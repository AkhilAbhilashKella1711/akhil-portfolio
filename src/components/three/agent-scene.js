/**
 * The agent — a studio-lit machine that stands in a lit cove, walks the
 * five-step pipeline as you scroll through "Inside the work", and reacts with
 * one of ten expressions.
 *
 * Deliberately imperative three.js rather than react-three-fiber: this is one
 * long-lived object graph driven by scroll position and a numeric mood state,
 * with no React state to reconcile per frame. It renders into a single fixed
 * full-viewport canvas that is clipped each frame to whichever plate is on
 * screen (#plate, #stage2, #actplate), so one WebGL context serves all three
 * placements.
 *
 * Plain JS on purpose: it is a direct port of the verified vanilla build, and
 * keeping it untyped avoids annotating several hundred throwaway locals.
 *
 * @param {{ onReady?: () => void }} [opts]
 * @returns {() => void} teardown
 */
import * as THREE from "three";

export function mountAgentScene(opts) {
  const options = opts || {};
  let disposed = false;
  const cleanups = [];
  /** Track every listener we add so the effect can undo it. */
  const on = (target, type, fn, o) => {
    target.addEventListener(type, fn, o);
    cleanups.push(() => target.removeEventListener(type, fn, o));
  };

  let frame = 0;

    if(typeof THREE === "undefined") return;
    const canvas = document.getElementById("stagecanvas");
    const PLATES = [
      {el:document.getElementById("plate"),    mode:"hero"},
      {el:document.getElementById("stage2"),   mode:"story"},
      {el:document.getElementById("actplate"), mode:"act"}
    ].filter(p=>p.el);
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const capEl  = document.getElementById("stagecap");
    const numEl  = document.getElementById("stagenum");
    const stepEls = [...document.querySelectorAll(".step")];
    const STAGE_NAMES = ["Intent","The core","Reasoning","Graph context","Execution"];
    const lerp = (a,b,k)=>a+(b-a)*k;

    /* ---------- renderer: soft shadows, filmic, sRGB ---------- */
    const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:"high-performance"});
    renderer.setClearAlpha(0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  
    const scene  = new THREE.Scene();
    /* a long lens — product-shot framing, no wide-angle distortion */
    const camera = new THREE.PerspectiveCamera(22, 1, 4, 40);
    camera.position.set(.34,.34,11.4);
    camera.lookAt(0,0,0);   /* without this the offset position shifts the whole scene off-centre */

    /* ---------- studio environment: two soft panels and a floor bounce ---------- */
    function envTexture(dark){
      const c = document.createElement("canvas"); c.width=768; c.height=384;
      const g = c.getContext("2d");
      const sky = g.createLinearGradient(0,0,0,384);
      if(dark){ sky.addColorStop(0,"#3A3E48"); sky.addColorStop(.48,"#20232A");
                sky.addColorStop(.52,"#0E1014"); sky.addColorStop(1,"#22252C"); }
      else    { sky.addColorStop(0,"#4A4E58"); sky.addColorStop(.48,"#2A2D34");
                sky.addColorStop(.52,"#14161A"); sky.addColorStop(1,"#2E3138"); }
      g.fillStyle=sky; g.fillRect(0,0,768,384);
      function pane(x,y,w,h,r,a){
        const gr=g.createRadialGradient(x,y,2,x,y,Math.max(w,h)*.62);
        gr.addColorStop(0,"rgba(255,255,255,"+a+")"); gr.addColorStop(1,"rgba(255,255,255,0)");
        g.save(); g.beginPath();
        g.moveTo(x-w/2+r,y-h/2);
        g.arcTo(x+w/2,y-h/2,x+w/2,y+h/2,r); g.arcTo(x+w/2,y+h/2,x-w/2,y+h/2,r);
        g.arcTo(x-w/2,y+h/2,x-w/2,y-h/2,r); g.arcTo(x-w/2,y-h/2,x+w/2,y-h/2,r);
        g.closePath(); g.clip();
        g.fillStyle="rgba(255,255,255,"+a+")"; g.fillRect(x-w/2,y-h/2,w,h);
        g.fillStyle=gr; g.fillRect(x-w/2-30,y-h/2-30,w+60,h+60);
        g.restore();
        const glow=g.createRadialGradient(x,y,3,x,y,Math.max(w,h)*1.1);
        glow.addColorStop(0,"rgba(255,255,255,"+(a*.5)+")"); glow.addColorStop(1,"rgba(255,255,255,0)");
        g.fillStyle=glow; g.beginPath(); g.arc(x,y,Math.max(w,h)*1.1,0,6.284); g.fill();
      }
      pane(225,105,225,135,45, dark?.94:1.0);   /* the key panel */
      pane(570, 90, 82,225,41, dark?.62:.72);   /* a narrow strip light */
      pane(390,324,525, 90,45, dark?.22:.30);   /* the floor bounce */
      const warm=g.createRadialGradient(90,225,8,90,225,225);
      warm.addColorStop(0, dark?"rgba(160,200,255,.24)":"rgba(255,226,190,.30)");
      warm.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle=warm; g.fillRect(0,0,768,384);
      const t=new THREE.CanvasTexture(c);
      t.mapping=THREE.EquirectangularReflectionMapping; t.colorSpace=THREE.SRGBColorSpace;
      return t;
    }
    const pmrem = new THREE.PMREMGenerator(renderer); 
    let envRT = null;

    /* ---------- the cove: floor sweeping up into a seamless backdrop,
                  painted to a texture so it can travel with the figure ---------- */
    const bdCanvas=document.createElement("canvas"); bdCanvas.width=256; bdCanvas.height=512;
    const bdTex=new THREE.CanvasTexture(bdCanvas);
    function paintBackdrop(dark){
      const g = bdCanvas.getContext("2d");
      g.clearRect(0,0,256,512);
      const sweep = g.createLinearGradient(0,0,0,512);
      if(dark){
        sweep.addColorStop(0,   "rgba(50,57,72,.94)");
        sweep.addColorStop(.30, "rgba(38,44,58,.92)");
        sweep.addColorStop(.60, "rgba(26,31,42,.86)");
        sweep.addColorStop(.74, "rgba(35,40,52,.88)");   /* the cove crease */
        sweep.addColorStop(1,   "rgba(52,58,70,.90)");   /* the floor, catching light */
      } else {
        sweep.addColorStop(0,   "rgba(126,123,116,.95)");
        sweep.addColorStop(.30, "rgba(170,167,159,.95)");
        sweep.addColorStop(.60, "rgba(205,202,194,.94)");
        sweep.addColorStop(.74, "rgba(216,213,205,.95)");
        sweep.addColorStop(1,   "rgba(235,233,227,.96)");
      }
      g.fillStyle=sweep; g.fillRect(0,0,256,512);
      /* the key panel's pool of light, high and to the left */
      const pool=g.createRadialGradient(84,150,6,110,190,230);
      pool.addColorStop(0, dark?"rgba(126,142,176,.30)":"rgba(255,255,252,.46)");
      pool.addColorStop(1,"rgba(0,0,0,0)");
      g.globalCompositeOperation="source-atop";
      g.fillStyle=pool; g.fillRect(0,0,256,512);
      /* feather every edge to nothing, so the plate never shows a border */
      g.globalCompositeOperation="destination-in";
      const mx=g.createLinearGradient(0,0,256,0);
      mx.addColorStop(0,"rgba(0,0,0,0)");   mx.addColorStop(.30,"rgba(0,0,0,1)");
      mx.addColorStop(.70,"rgba(0,0,0,1)"); mx.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle=mx; g.fillRect(0,0,256,512);
      const my=g.createLinearGradient(0,0,0,512);
      my.addColorStop(0,"rgba(0,0,0,0)");   my.addColorStop(.24,"rgba(0,0,0,1)");
      my.addColorStop(.78,"rgba(0,0,0,1)"); my.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle=my; g.fillRect(0,0,256,512);
      g.globalCompositeOperation="source-over";
      bdTex.needsUpdate=true;
    }
    const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(1,1),
      new THREE.MeshBasicMaterial({map:bdTex, toneMapped:false, transparent:true, depthWrite:false}));
    backdrop.position.z=-2.6; backdrop.visible=false; scene.add(backdrop);

    /* ---------- three-point light; the key carries the soft shadow ---------- */
    const key  = new THREE.DirectionalLight(0xffffff, 3.1);
    key.position.set(3.0,5.2,3.4); key.castShadow=true;
    key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.near=1; key.shadow.camera.far=18;
    key.shadow.camera.left=-4; key.shadow.camera.right=4;
    key.shadow.camera.top=4;  key.shadow.camera.bottom=-4;
    key.shadow.radius=7; key.shadow.bias=-0.0006; key.shadow.normalBias=0.02;
    scene.add(key); scene.add(key.target);
    const fillL = new THREE.DirectionalLight(0xBFD4FF, .85); fillL.position.set(-4,.6,2.6); scene.add(fillL);
    const rim   = new THREE.DirectionalLight(0xFFF0DC, 1.5); rim.position.set(-1.6,2.4,-4.2); scene.add(rim);
    const hemi  = new THREE.HemisphereLight(0xE8F0FF, 0x8A857C, .5); scene.add(hemi);

    /* ---------- palette ---------- */
    const CY = 0x9FE8FF, AM = 0xFFBE86, VI = 0xB9B4FF;
    let DARK = true;
    const SHELL  = new THREE.MeshPhysicalMaterial({color:0xFAFAFA, roughness:.36, metalness:0,
      clearcoat:1, clearcoatRoughness:.055, envMapIntensity:1.15,
      sheen:.5, sheenRoughness:.5, sheenColor:new THREE.Color(0xffffff)});
    const ACCENT = new THREE.MeshPhysicalMaterial({color:0xF2A6A0, roughness:.44, metalness:0,
      clearcoat:.85, clearcoatRoughness:.12, envMapIntensity:1.0});
    const SOFT   = new THREE.MeshPhysicalMaterial({color:0xE9E7E1, roughness:.85, metalness:0, envMapIntensity:.55});
    const LENS   = new THREE.MeshPhysicalMaterial({color:0x03040A, roughness:.07, metalness:0,
      clearcoat:1, clearcoatRoughness:.015, envMapIntensity:.95});
    const GLASS  = new THREE.MeshPhysicalMaterial({color:0xffffff, transparent:true, opacity:.045,
      roughness:.015, metalness:0, clearcoat:1, clearcoatRoughness:.01, envMapIntensity:1.35, depthWrite:false});
    const GRILLE = new THREE.MeshStandardMaterial({color:0x2A2C31, roughness:.6, metalness:.2});

    function relight(){
      DARK = document.documentElement.getAttribute("data-theme")
        ? document.documentElement.getAttribute("data-theme")==="dark"
        : !matchMedia("(prefers-color-scheme: light)").matches;
      const tex = envTexture(DARK);
      if(envRT) envRT.dispose();
      envRT = pmrem.fromEquirectangular(tex); scene.environment = envRT.texture; tex.dispose();
      paintBackdrop(DARK);
      /* the shell stays white in both themes; only what it reflects changes */
      SHELL.envMapIntensity  = DARK ? 1.28 : 1.10;
      ACCENT.envMapIntensity = DARK ? 1.10 : .98;
      key.intensity  = DARK ? 3.25 : 3.00;
      rim.intensity  = DARK ? 1.65 : 1.35;
      hemi.intensity = DARK ? .44  : .58;
      renderer.toneMappingExposure = DARK ? 1.05 : 1.00;
      if(typeof render === "function") render();
    }
    window.__relight = relight;

    const world = new THREE.Group(); scene.add(world);

    /* ======================================================================
       Geometry helper — a soft squircle. The whole character is built from these.
       ====================================================================== */
    function roundedBox(w,h,d,r,seg){
      seg = seg || 20;
      const g = new THREE.BoxGeometry(w,h,d,seg,seg,seg);
      const p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3();
      const hx = w/2-r, hy = h/2-r, hz = d/2-r;
      for(let i=0;i<p.count;i++){
        v.fromBufferAttribute(p,i);
        c.set(Math.max(-hx,Math.min(hx,v.x)), Math.max(-hy,Math.min(hy,v.y)), Math.max(-hz,Math.min(hz,v.z)));
        v.sub(c); v.multiplyScalar(r/(v.length()||1e-6)).add(c);
        p.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals(); return g;
    }

    /* ----------------------------------------------------------------------
       The display — drawn on black, blended additively behind the glass, so
       the glyphs read as light coming out of the panel rather than paint on it.
       ---------------------------------------------------------------------- */
    const MOODS = ["idle","happy","curious","focus","think","scan","proud","wow","sleepy","love"];
    function makeFace(){
      const CW=384, CH=272;
      const c=document.createElement("canvas"); c.width=CW; c.height=CH;
      const g=c.getContext("2d");
      const tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace;
      let mood="idle", pop=0, tilt=0, blink=1.6, blinkAmt=1, px=0, py=0, look=0, sac=1.2, acc=0;
      const LIT="#DCE9FF";

      function rr(x,y,w,h,r){ r=Math.max(0,Math.min(r,w/2,h/2));
        g.beginPath(); g.moveTo(x-w/2+r,y-h/2);
        g.arcTo(x+w/2,y-h/2,x+w/2,y+h/2,r); g.arcTo(x+w/2,y+h/2,x-w/2,y+h/2,r);
        g.arcTo(x-w/2,y+h/2,x-w/2,y-h/2,r); g.arcTo(x-w/2,y-h/2,x+w/2,y-h/2,r); g.closePath(); }
      function heart(x,y,s){ g.beginPath(); g.moveTo(x,y+s*.72);
        g.bezierCurveTo(x-s*1.5,y-s*.3,x-s*.55,y-s*1.1,x,y-s*.34);
        g.bezierCurveTo(x+s*.55,y-s*1.1,x+s*1.5,y-s*.3,x,y+s*.72); g.closePath(); }
      function star(x,y,r0){ g.beginPath();
        for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5, r=i%2?r0*.42:r0;
          g[i?"lineTo":"moveTo"](x+Math.cos(a)*r, y+Math.sin(a)*r);} g.closePath(); }

      function draw(t){
        g.fillStyle="#000"; g.fillRect(0,0,CW,CH);
        const cx=CW/2, cy=CH/2-6, gap=82;
        const ox=px*13, oy=py*9+Math.sin(t*1.4)*1.6;
        const shut=blinkAmt<.45;
        g.save(); g.translate(cx+ox,cy+oy); g.scale(1+pop*.26,1-pop*.15); g.translate(-cx-ox,-cy-oy);
        g.shadowColor="rgba(190,220,255,.85)"; g.shadowBlur=13;
        g.fillStyle=LIT; g.strokeStyle=LIT; g.lineCap="round"; g.lineJoin="round";
        for(const sx of [-1,1]){
          const ex=cx+sx*gap+ox, ey=cy+oy;
          if(shut){ g.lineWidth=17; g.beginPath(); g.moveTo(ex-33,ey); g.lineTo(ex+33,ey); g.stroke(); continue; }
          switch(mood){
            case "happy": g.lineWidth=20; g.beginPath();
              g.arc(ex,ey+14,34,Math.PI*1.10,Math.PI*1.90); g.stroke(); break;
            case "sleepy": g.lineWidth=17; g.beginPath();
              g.arc(ex,ey-15,32,Math.PI*.12,Math.PI*.88); g.stroke(); break;
            case "focus": g.lineWidth=17; g.beginPath();
              g.moveTo(ex-34,ey-8*sx); g.lineTo(ex+34,ey+8*sx); g.stroke(); break;
            case "scan": {
              g.lineWidth=17; g.beginPath(); g.moveTo(ex-34,ey); g.lineTo(ex+34,ey); g.stroke();
              const k=(Math.sin(t*2.6+sx)*.5+.5);
              g.globalAlpha=.6; g.lineWidth=7; g.beginPath();
              g.moveTo(ex-34+k*58,ey-19); g.lineTo(ex-34+k*58,ey+19); g.stroke(); g.globalAlpha=1; break; }
            case "think": rr(ex,ey-4,38,25,11); g.fill();
              g.lineWidth=11; g.beginPath();
              g.moveTo(ex-25,ey-30-6*sx); g.lineTo(ex+25,ey-22+6*sx); g.stroke(); break;
            case "wow": rr(ex,ey,54,62,27); g.fill();
              g.shadowBlur=0; g.fillStyle="#000"; rr(ex-sx*9,ey-16,19,14,6); g.fill();
              g.fillStyle=LIT; g.shadowBlur=13; break;
            case "proud": star(ex,ey,33); g.fill(); break;
            case "love": heart(ex,ey,33); g.fill(); break;
            case "curious": { const h=sx<0?56:40, w=sx<0?45:38;
              rr(ex,ey,w,h,w/2); g.fill();
              g.shadowBlur=0; g.fillStyle="#000"; rr(ex-sx*7,ey-h*.24,w*.36,h*.18,5); g.fill();
              g.fillStyle=LIT; g.shadowBlur=13; break; }
            default: rr(ex,ey,42,50,19); g.fill();
              g.shadowBlur=0; g.fillStyle="#000"; rr(ex-sx*7,ey-12,16,11,5); g.fill();
              g.fillStyle=LIT; g.shadowBlur=34;
          }
        }
        if(!shut){
          const my=cy+oy+64; g.shadowBlur=11; g.lineWidth=13; g.strokeStyle=LIT;
          const sm=(w2,d)=>{g.beginPath(); g.moveTo(cx-w2+ox,my);
            g.quadraticCurveTo(cx+ox,my+d,cx+w2+ox,my); g.stroke();};
          if(mood==="happy"||mood==="proud"||mood==="love") sm(40,30);
          else if(mood==="wow"){ rr(cx+ox,my+2,34,34,17); g.fill(); }
          else if(mood==="sleepy"){ rr(cx+ox,my,20,17,9); g.fill(); }
          else if(mood==="think"||mood==="focus"||mood==="scan") sm(28,-11);
          else sm(26,13);
        }
        g.restore();
        g.shadowBlur=16;
        if(mood==="think"){ g.fillStyle=LIT;
          for(let i=0;i<3;i++){ g.globalAlpha=.3+.7*Math.max(0,Math.sin(t*3-i*.7));
            g.beginPath(); g.arc(CW-76+i*20,34,6,0,6.284); g.fill(); } g.globalAlpha=1; }
        if(mood==="love"){ g.fillStyle="rgba(255,170,195,.95)"; g.shadowColor="rgba(255,170,195,.9)";
          for(let i=0;i<3;i++){ const a=(t*.9+i*.6)%1; g.globalAlpha=1-a;
            heart(CW-56-i*16,CH*.74-a*74,11-i*2); g.fill(); } g.globalAlpha=1; }
        if(mood==="proud"){ g.fillStyle="rgba(255,224,180,.95)"; g.shadowColor="rgba(255,214,160,.9)";
          for(let i=0;i<3;i++){ star(42+i*13,44+Math.sin(t*2+i)*7,8-i*1.6); g.fill(); } }
        if(mood==="sleepy"){ g.fillStyle="rgba(200,225,255,.9)"; g.textAlign="center";
          for(let i=0;i<3;i++){ const a=(t*.45+i*.33)%1; g.globalAlpha=1-a;
            g.font="600 "+(17+i*7)+"px Archivo, sans-serif"; g.fillText("z",CW-58+i*12,CH*.5-a*62); }
          g.globalAlpha=1; }
        if(mood==="curious"){ g.fillStyle=LIT; g.textAlign="center"; g.font="700 40px Archivo, sans-serif";
          g.globalAlpha=.5+.5*Math.abs(Math.sin(t*3)); g.fillText("?",CW-48,54); g.globalAlpha=1; }
        g.shadowBlur=0; tex.needsUpdate=true;
      }

      return {tex,
        get mood(){return mood;}, get wobble(){return pop;}, get tilt(){return tilt;},
        set(m){ if(m && m!==mood && MOODS.indexOf(m)>=0){ mood=m; pop=1; blink=.9;
          tilt = (m==="curious"? .15 : m==="think"? -.12 : m==="wow"? .05 : 0); return true; } return false; },
        poke(){ pop=1.5; blink=1.1; },
        update(dt,t,mx,my,vis){
          dt = Math.max(0, dt);
          pop *= Math.pow(.006,dt);
          blink -= dt; blinkAmt=1;
          if(blink<.13) blinkAmt=Math.max(.05,Math.abs(Math.sin((blink/.13)*Math.PI)));
          if(blink<0) blink=(mood==="sleepy"?.9:1.8)+Math.random()*2.8;
          sac -= dt; if(sac<0){ look=(Math.random()-.5)*1.5; sac=.8+Math.random()*2.0; }
          px += ((mx*.7+look*.5)-px)*Math.min(1,dt*3.4);
          py += ((my*.5+Math.sin(t*.5)*.18)-py)*Math.min(1,dt*3.4);
          acc += dt; if(vis!==false && acc>1/24){ acc=0; draw(t); }
        }};
    }

    /* ======================================================================
       The character — squircle head, pebble body, paddle arms, pad feet
       ====================================================================== */
    const face = makeFace();
    const robot = new THREE.Group(); world.add(robot);
    const rig   = new THREE.Group(); robot.add(rig);
    const headGrp = new THREE.Group(); headGrp.position.y=.56; rig.add(headGrp);
    const bodyGrp = new THREE.Group(); bodyGrp.position.y=-.90; rig.add(bodyGrp);
    let armL, armR, handR;
    let flagRig=null, flagGeo=null, flagBase=null;

    (function build(){
      /* head: a soft squircle, not an egg */
      const hm = new THREE.Mesh(roundedBox(1.94,1.70,1.52,.54,22), SHELL);
      hm.castShadow=true; hm.receiveShadow=true; headGrp.add(hm);
      /* crown seam */
      const seam = new THREE.Mesh(new THREE.TorusGeometry(.62,.012,6,48), ACCENT);
      seam.rotation.x=Math.PI/2; seam.position.y=.80; headGrp.add(seam);
      /* face: bezel step, gloss lens, additive display, glass plate */
      const bezel = new THREE.Mesh(roundedBox(1.48,1.16,.09,.28,16), ACCENT);
      bezel.position.z=.735; headGrp.add(bezel);
      const lens  = new THREE.Mesh(roundedBox(1.34,1.04,.10,.25,16), LENS);
      lens.position.z=.775; headGrp.add(lens);
      const disp  = new THREE.Mesh(new THREE.PlaneGeometry(1.24,.95),
        new THREE.MeshBasicMaterial({map:face.tex, toneMapped:false, transparent:true,
          blending:THREE.AdditiveBlending, depthWrite:false}));
      disp.position.z=.828; headGrp.add(disp);
      const glass = new THREE.Mesh(roundedBox(1.36,1.06,.05,.25,16), GLASS);
      glass.position.z=.845; headGrp.add(glass);
      /* ear pads */
      for(const sx of [-1,1]){
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(.30,.30,.14,32), ACCENT);
        pad.rotation.z=Math.PI/2; pad.position.set(sx*.98,-.06,0);
        pad.castShadow=true; headGrp.add(pad);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(.20,.016,8,28), SOFT);
        ring.position.set(sx*1.06,-.06,0); ring.rotation.y=Math.PI/2; headGrp.add(ring);
      }
      /* collar */
      const collar = new THREE.Mesh(roundedBox(.86,.46,.76,.18,14), ACCENT);
      collar.position.y=.58; collar.castShadow=true; bodyGrp.add(collar);

      /* body: a pebble, wider at the base */
      const bm = new THREE.Mesh(roundedBox(1.64,1.26,1.40,.48,22), SHELL);
      bm.castShadow=true; bm.receiveShadow=true; bodyGrp.add(bm);
      /* speaker grille */
      const holes = new THREE.InstancedMesh(new THREE.CylinderGeometry(.026,.026,.05,8), GRILLE, 33);
      const o = new THREE.Object3D(); let n=0;
      for(let r=0;r<3;r++) for(let cN=0;cN<11;cN++){
        o.position.set((cN-5)*.072,.16-r*.072,.702);
        o.rotation.x=Math.PI/2; o.updateMatrix(); holes.setMatrixAt(n++,o.matrix);
      }
      bodyGrp.add(holes);
      const pill = new THREE.Mesh(roundedBox(.34,.12,.06,.055,10), ACCENT);
      pill.position.set(0,-.28,.706); bodyGrp.add(pill);
      /* a fine seam right around the body */
      const bseam = new THREE.Mesh(new THREE.TorusGeometry(.78,.010,6,48), SOFT);
      bseam.rotation.x=Math.PI/2; bseam.position.y=-.20; bseam.scale.set(1,1,.88); bodyGrp.add(bseam);

      /* paddle arms on ball shoulders */
      function arm(sx){
        const p = new THREE.Group(); p.position.set(sx*1.00,.20,.12); bodyGrp.add(p);
        const bl = new THREE.Mesh(new THREE.SphereGeometry(.20,26,18), SOFT);
        bl.castShadow=true; p.add(bl);
        const pad = new THREE.Mesh(roundedBox(.36,.68,.34,.17,16), SHELL);
        pad.position.y=-.44; pad.castShadow=true; pad.receiveShadow=true; p.add(pad);
        const tip = new THREE.Mesh(roundedBox(.32,.20,.31,.14,12), ACCENT);
        tip.position.y=-.72; tip.castShadow=true; p.add(tip);
        const hand = new THREE.Group(); hand.position.y=-.86; p.add(hand);
        return {pivot:p, hand:hand};
      }
      armL = arm(-1); armR = arm(1); handR = armR.hand;
      armL.pivot.rotation.z=-.58; armR.pivot.rotation.z=.48;

      /* short legs, pad feet */
      for(const sx of [-1,1]){
        const leg = new THREE.Mesh(roundedBox(.34,.30,.34,.14,12), SOFT);
        leg.position.set(sx*.38,-.72,0); leg.castShadow=true; bodyGrp.add(leg);
        const foot = new THREE.Mesh(roundedBox(.54,.24,.74,.11,14), SHELL);
        foot.position.set(sx*.38,-.94,.12); foot.castShadow=true; foot.receiveShadow=true; bodyGrp.add(foot);
        const sole = new THREE.Mesh(roundedBox(.50,.06,.68,.03,8), ACCENT);
        sole.position.set(sx*.38,-1.045,.12); bodyGrp.add(sole);
      }
    })();

    /* ======================================================================
       The mark — a flag in the right hand, on a real waving mesh
       ====================================================================== */
    (function(){
      flagRig = new THREE.Group(); rig.add(flagRig);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.028,.032,1.70,10), SOFT);
      pole.position.y=.40; pole.castShadow=true; flagRig.add(pole);
      const finial = new THREE.Mesh(new THREE.SphereGeometry(.055,18,12), ACCENT);
      finial.position.y=1.26; flagRig.add(finial);

      const fc=document.createElement("canvas"); fc.width=256; fc.height=160;
      (function(){const q=fc.getContext("2d");
        const bg=q.createLinearGradient(0,0,256,160);
        bg.addColorStop(0,"#14161E"); bg.addColorStop(1,"#262A36");
        q.fillStyle=bg; q.fillRect(0,0,256,160);
        q.strokeStyle="rgba(242,166,160,.72)"; q.lineWidth=3; q.strokeRect(9,9,238,142);
        q.fillStyle="#F7F7F5"; q.textAlign="center"; q.textBaseline="middle";
        q.font="800 84px Archivo, Helvetica, sans-serif"; q.fillText("AK",128,72);
        q.fillStyle="rgba(242,166,160,.92)"; q.font="500 16px 'DM Mono', monospace";
        q.fillText("ASTRAKRATOS",128,130);})();
      const ftex=new THREE.CanvasTexture(fc); ftex.colorSpace=THREE.SRGBColorSpace;

      flagGeo = new THREE.PlaneGeometry(.98,.62,18,10);
      flagGeo.translate(.49,0,0);
      flagBase = flagGeo.attributes.position.array.slice();
      const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({
        map:ftex, roughness:.72, metalness:0, side:THREE.DoubleSide, envMapIntensity:.6}));
      flag.position.set(.03,.86,0); flag.castShadow=true; flagRig.add(flag);
    })();

    /* ======================================================================
       Grounding — it stands on something, and the parts occlude each other
       ====================================================================== */
    const GY = -2.06;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(26,26), new THREE.ShadowMaterial({opacity:.30}));
    ground.rotation.x=-Math.PI/2; ground.position.y=GY; ground.receiveShadow=true; robot.add(ground);

    const ccTex=(function(){
      const c=document.createElement("canvas"); c.width=c.height=256; const g=c.getContext("2d");
      const r=g.createRadialGradient(128,128,4,128,128,126);
      r.addColorStop(0,"rgba(0,0,0,.60)"); r.addColorStop(.42,"rgba(0,0,0,.28)");
      r.addColorStop(1,"rgba(0,0,0,0)"); g.fillStyle=r; g.fillRect(0,0,256,256);
      return new THREE.CanvasTexture(c);
    })();
    const contact = new THREE.Mesh(new THREE.PlaneGeometry(3.5,2.1),
      new THREE.MeshBasicMaterial({map:ccTex, transparent:true, depthWrite:false}));
    contact.rotation.x=-Math.PI/2; contact.position.set(0,GY+.004,.16); robot.add(contact);

    const aoTex=(function(){
      const c=document.createElement("canvas"); c.width=c.height=128; const g=c.getContext("2d");
      const r=g.createRadialGradient(64,64,2,64,64,63);
      r.addColorStop(0,"rgba(0,0,0,.55)"); r.addColorStop(.5,"rgba(0,0,0,.22)");
      r.addColorStop(1,"rgba(0,0,0,0)"); g.fillStyle=r; g.fillRect(0,0,128,128);
      return new THREE.CanvasTexture(c);
    })();
    function aoPatch(w,h,x,y,z,rotX){
      const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
        new THREE.MeshBasicMaterial({map:aoTex, transparent:true, depthWrite:false, opacity:.9}));
      m.position.set(x,y,z); if(rotX) m.rotation.x=rotX; rig.add(m); return m;
    }
    aoPatch(1.5,.66, 0,-.30,.30);                 /* under the chin */
    aoPatch(.9,.44,-1.00,-1.14,.22);              /* left arm root */
    aoPatch(.9,.44, 1.00,-1.14,.22);              /* right arm root */
    aoPatch(1.9,.60, 0,-1.92,.10,-Math.PI*.42);   /* between the feet */

    /* ======================================================================
       Voice — a short chirp per mood, off until you ask for it
       ====================================================================== */
    const chirp=(function(){
      const SEQ={up:[[523,.07],[659,.07],[784,.11]], down:[[494,.09],[392,.15]],
        flat:[[523,.08],[523,.10]], ping:[[880,.05],[1170,.05],[880,.09]]};
      let ac=null, on=false;
      return {get on(){return on;},
        toggle(){ on=!on; if(on&&!ac){ try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch{on=false;} }
          if(on&&ac&&ac.state==="suspended") ac.resume(); return on; },
        play(k){ if(!on||!ac) return; const s=SEQ[k]||SEQ.flat; let at=ac.currentTime;
          s.forEach(([f,d])=>{ const o=ac.createOscillator(), g2=ac.createGain();
            o.type="triangle"; o.frequency.setValueAtTime(f,at);
            g2.gain.setValueAtTime(.0001,at); g2.gain.exponentialRampToValueAtTime(.045,at+.012);
            g2.gain.exponentialRampToValueAtTime(.0001,at+d);
            o.connect(g2).connect(ac.destination); o.start(at); o.stop(at+d+.02); at+=d*.86; });}};
    })();
    (function(){
      const btn=document.getElementById("sndbtn"); if(!btn) return;
      on(btn,"click",()=>{ btn.textContent = chirp.toggle() ? "Sound on" : "Sound off"; });
    })();
    /* ======================================================================
       Stage helpers
       ====================================================================== */
    function stage(){
      const g = new THREE.Group(); g.visible = false; world.add(g);
      const mats = [];
      return {
        g, mats,
        track(m){ (Array.isArray(m)?m:[m]).forEach(x=>{ x.transparent=true; mats.push([x, x.opacity]); }); },
        set(w){
          g.visible = w > .012;
          if(!g.visible) return;
          g.scale.setScalar(.80 + .20*w);
          g.rotation.x = (1-w) * .55;
          mats.forEach(([m,o])=> m.opacity = o*w);
        }
      };
    }
    const S = [];

    /* --- 00 · Intent: a request travels in --- */
    (function(){
      const st = stage(); S.push(st);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.1,-1.0,0), new THREE.Vector3(-1.0,.35,.4),
        new THREE.Vector3(.25,-.2,-.3), new THREE.Vector3(1.35,.55,0)
      ]);
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(140)),
        new THREE.LineBasicMaterial({color:0x8FA0BC, transparent:true, opacity:.55}));
      st.g.add(line); st.track(line.material);

      const TRAIL = 16, dots = [];
      for(let i=0;i<TRAIL;i++){
        const m = new THREE.Mesh(new THREE.SphereGeometry(.052 - i*0.0026, 14, 10),
          new THREE.MeshBasicMaterial({color: i<3?CY:VI, toneMapped:false, transparent:true, opacity:1 - i/TRAIL}));
        st.g.add(m); dots.push(m); st.track(m.material);
      }
      const target = new THREE.Mesh(new THREE.TorusGeometry(.36,.016,10,44),
        new THREE.MeshBasicMaterial({color:CY, toneMapped:false, transparent:true, opacity:.85}));
      target.position.set(1.35,.55,0); st.g.add(target); st.track(target.material);

      st.tick = (t)=>{
        const base = (t*.26)%1;
        dots.forEach((d,i)=>{
          const u = (base - i*0.012 + 1)%1;
          d.position.copy(curve.getPoint(u));
        });
        target.scale.setScalar(1 + Math.sin(t*2.4)*.09);
        target.rotation.z = t*.5;
      };
    })();

    /* --- 01 · The core: silicon, routing --- */
    (function(){
      const st = stage(); S.push(st);
      const c=document.createElement("canvas"); c.width=c.height=512; const g=c.getContext("2d");
      function paint(){
        g.fillStyle="#05070C"; g.fillRect(0,0,512,512);
        g.strokeStyle="#12202F"; g.lineWidth=2;
        for(let i=0;i<=512;i+=32){ g.beginPath(); g.moveTo(i,0); g.lineTo(i,512); g.stroke();
                                   g.beginPath(); g.moveTo(0,i); g.lineTo(512,i); g.stroke(); }
        /* orthogonal traces radiating from the die centre */
        g.lineCap="round"; g.lineJoin="round";
        for(let i=0;i<46;i++){
          const a = Math.random(), x0 = 256 + (Math.random()-.5)*90, y0 = 256 + (Math.random()-.5)*90;
          const dir = Math.floor(Math.random()*4), len = 90 + Math.random()*150;
          g.strokeStyle = a>.72 ? "#FFC48E" : (a>.4 ? "#6FD4E8" : "#28506B");
          g.lineWidth = a>.72 ? 5 : 3.2;
          g.beginPath(); g.moveTo(x0,y0);
          let x=x0,y=y0;
          for(let k=0;k<2;k++){
            const d=(dir+k)%4, l=len/(k+1.6);
            x += d===0? l : d===2? -l : 0; y += d===1? l : d===3? -l : 0;
            g.lineTo(x,y);
          }
          g.stroke();
          g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(x,y,5,0,6.284); g.fill();
        }
        g.strokeStyle="#8FE9FF"; g.lineWidth=4; g.strokeRect(196,196,120,120);
        g.fillStyle="#0C1826"; g.fillRect(200,200,112,112);
        g.fillStyle="#8FE9FF"; g.font="bold 26px monospace"; g.textAlign="center";
        g.fillText("AGENT", 256, 250); g.fillText("CORE", 256, 282);
      }
      paint();
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const emi = new THREE.CanvasTexture(c); emi.colorSpace = THREE.SRGBColorSpace;

      const die = new THREE.Mesh(new THREE.BoxGeometry(2.5,.14,2.5),
        new THREE.MeshStandardMaterial({map:tex, emissiveMap:emi, emissive:0xffffff,
          emissiveIntensity:.85, roughness:.55, metalness:.15, transparent:true}));
      die.rotation.x = -Math.PI*0.30; st.g.add(die); st.track(die.material);

      const pins = new THREE.InstancedMesh(new THREE.BoxGeometry(.075,.05,.28),
        new THREE.MeshStandardMaterial({color:0xC9CEDB, roughness:.35, metalness:.85, transparent:true}), 48);
      const d = new THREE.Object3D();
      for(let i=0;i<48;i++){
        const side = i%4, k = (Math.floor(i/4)/11 - .5)*2.1;
        d.position.set(side===0? k : side===1? 1.3 : side===2? k : -1.3, 0,
                       side===0? 1.3 : side===1? k : side===2? -1.3 : k);
        d.rotation.y = (side%2===0)? Math.PI/2 : 0;
        d.updateMatrix(); pins.setMatrixAt(i,d.matrix);
      }
      pins.rotation.x = -Math.PI*0.30; st.g.add(pins); st.track(pins.material);

      /* the routing beam: which provider gets this call */
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,1,8),
        new THREE.MeshBasicMaterial({color:AM, toneMapped:false, transparent:true, opacity:.9}));
      st.g.add(beam); st.track(beam.material);
      const chips = [];
      for(let i=0;i<4;i++){
        const m = new THREE.Mesh(new THREE.BoxGeometry(.42,.10,.42),
          new THREE.MeshStandardMaterial({color:0x1A2130, roughness:.4, metalness:.6,
            emissive:AM, emissiveIntensity:0, transparent:true}));
        const a = i/4*Math.PI*2 + .4;
        m.position.set(Math.cos(a)*1.75, .16, Math.sin(a)*1.75);
        m.rotation.x = -Math.PI*0.30; st.g.add(m); chips.push(m); st.track(m.material);
      }
      st.tick = (t)=>{
        st.g.rotation.y = Math.sin(t*.22)*.28;
        die.material.emissiveIntensity = .7 + Math.sin(t*2.2)*.22;
        const pick = Math.floor(t*.55)%4;
        chips.forEach((m,i)=>{
          const on = i===pick ? 1 : 0;
          m.material.emissiveIntensity += (on*1.5 - m.material.emissiveIntensity)*.10;
          m.position.y = .16 + (i===pick? Math.sin(t*4)*.05 : 0);
        });
        const p = chips[pick].position;
        beam.position.set(p.x/2, p.y/2 + .05, p.z/2);
        beam.scale.y = p.length();
        beam.lookAt(p); beam.rotateX(Math.PI/2);
        beam.material.opacity = .35 + Math.abs(Math.sin(t*3))*.5;
      };
    })();

    /* --- 02 · Reasoning: layers, activations, a tool chosen --- */
    (function(){
      const st = stage(); S.push(st);
      const L = [4,7,7,5], xs = [-1.5,-.5,.5,1.5], pos = [];
      L.forEach((n,li)=>{ for(let i=0;i<n;i++)
        pos.push(new THREE.Vector3(xs[li], (i-(n-1)/2)*.40, 0)); });
      const idx = []; let o=0; L.forEach(n=>{ idx.push([o,o+n]); o+=n; });

      const nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(.072,18,12),
        new THREE.MeshStandardMaterial({color:0xFFFFFF, emissive:CY, emissiveIntensity:.55,
          roughness:.3, metalness:.1, transparent:true}), pos.length);
      const dd = new THREE.Object3D();
      pos.forEach((p,i)=>{ dd.position.copy(p); dd.updateMatrix(); nodes.setMatrixAt(i,dd.matrix); });
      st.g.add(nodes); st.track(nodes.material);

      const verts=[], pairs=[];
      for(let l=0;l<L.length-1;l++){
        for(let a=idx[l][0];a<idx[l][1];a++) for(let b=idx[l+1][0];b<idx[l+1][1];b++){
          verts.push(pos[a].x,pos[a].y,pos[a].z, pos[b].x,pos[b].y,pos[b].z); pairs.push([a,b]);
        }
      }
      const eg = new THREE.BufferGeometry();
      eg.setAttribute("position", new THREE.Float32BufferAttribute(verts,3));
      const edges = new THREE.LineSegments(eg,
        new THREE.LineBasicMaterial({color:0x8093B4, transparent:true, opacity:.28}));
      st.g.add(edges); st.track(edges.material);

      const NP = 26, fires = [];
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(NP*3),3));
      const pts = new THREE.Points(pg, new THREE.PointsMaterial({color:CY, size:.10,
        sizeAttenuation:true, transparent:true, opacity:1, toneMapped:false}));
      st.g.add(pts); st.track(pts.material);
      for(let i=0;i<NP;i++) fires.push({e:Math.floor(Math.random()*pairs.length), t:Math.random(), v:.5+Math.random()*.9});

      st.tick = (t,dt)=>{
        st.g.rotation.y = Math.sin(t*.25)*.30;
        const arr = pg.attributes.position.array;
        fires.forEach((f,i)=>{
          f.t += f.v*dt;
          if(f.t>1){ f.t=0; f.e=Math.floor(Math.random()*pairs.length); }
          const [a,b]=pairs[f.e], A=pos[a], B=pos[b];
          arr[i*3]=A.x+(B.x-A.x)*f.t; arr[i*3+1]=A.y+(B.y-A.y)*f.t; arr[i*3+2]=A.z+(B.z-A.z)*f.t;
        });
        pg.attributes.position.needsUpdate = true;
        nodes.material.emissiveIntensity = .55 + Math.sin(t*3)*.25;
      };
    })();

    /* --- 03 · Graph context: traverse, don't search --- */
    (function(){
      const st = stage(); S.push(st);
      const N = 40, R = 1.35, P=[];
      const phi = Math.PI*(3-Math.sqrt(5));
      for(let i=0;i<N;i++){
        const y=1-(i/(N-1))*2, r=Math.sqrt(Math.max(0,1-y*y)), th=phi*i;
        P.push(new THREE.Vector3(Math.cos(th)*r*R, y*R*.9, Math.sin(th)*r*R));
      }
      const adj = P.map(()=>[]), verts=[], pairs=[];
      for(let i=0;i<N;i++){
        const d = P.map((p,j)=>[j,p.distanceToSquared(P[i])]).filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]);
        for(let k=0;k<2;k++){ const j=d[k][0];
          if(adj[i].includes(j)) continue;
          adj[i].push(j); adj[j].push(i); pairs.push([i,j]);
          verts.push(P[i].x,P[i].y,P[i].z,P[j].x,P[j].y,P[j].z);
        }
      }
      const eg = new THREE.BufferGeometry();
      eg.setAttribute("position", new THREE.Float32BufferAttribute(verts,3));
      const edges = new THREE.LineSegments(eg,
        new THREE.LineBasicMaterial({color:0x7E8FAE, transparent:true, opacity:.34}));
      st.g.add(edges); st.track(edges.material);

      const nodes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.062,1),
        new THREE.MeshStandardMaterial({color:0xFFFFFF, roughness:.35, metalness:.1, transparent:true}), N);
      const dd = new THREE.Object3D();
      const col = new Float32Array(N*3);
      const base = new THREE.Color(0x9AA6BE), hot = new THREE.Color(CY);
      for(let i=0;i<N;i++){
        dd.position.copy(P[i]); dd.scale.setScalar(i%7===0?1.7:1); dd.updateMatrix(); nodes.setMatrixAt(i,dd.matrix);
        base.toArray(col,i*3);
      }
      nodes.instanceColor = new THREE.InstancedBufferAttribute(col,3);
      st.g.add(nodes); st.track(nodes.material);

      /* a breadth-first wave, so it reads as traversal rather than twinkle */
      let wave = 0, order = [], seen = new Set([0]), q=[0];
      while(q.length){ const c=q.shift(); order.push(c);
        adj[c].forEach(n=>{ if(!seen.has(n)){ seen.add(n); q.push(n);} }); }
      const heat = new Float32Array(N);

      st.tick = (t,dt)=>{
        st.g.rotation.y = t*.16; st.g.rotation.x = Math.sin(t*.2)*.15;
        wave += dt*7.5; if(wave > order.length+18) wave = 0;
        for(let i=0;i<N;i++){
          const at = order.indexOf(i);
          const on = (at >= 0 && wave > at && wave < at + 14) ? 1 : 0;
          heat[i] += (on - heat[i]) * Math.min(1, dt*4.5);
          const c = base.clone().lerp(hot, heat[i]);
          c.toArray(col, i*3);
        }
        nodes.instanceColor.needsUpdate = true;
      };
    })();

    /* --- 04 · Execution: connectors fire, the answer streams back --- */
    (function(){
      const st = stage(); S.push(st);
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.42,1),
        new THREE.MeshStandardMaterial({color:0xFFFFFF, emissive:CY, emissiveIntensity:.5,
          roughness:.25, metalness:.2, transparent:true}));
      st.g.add(core); st.track(core.material);
      const cage = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.62,1)),
        new THREE.LineBasicMaterial({color:CY, transparent:true, opacity:.35}));
      st.g.add(cage); st.track(cage.material);

      const K = 7, boxes = [], beams = [];
      for(let i=0;i<K;i++){
        const a = i/K*Math.PI*2;
        const p = new THREE.Vector3(Math.cos(a)*1.5, Math.sin(a)*1.5*.62, Math.sin(a*1.7)*.35);
        const b = new THREE.Mesh(new THREE.BoxGeometry(.30,.30,.30),
          new THREE.MeshStandardMaterial({color:0x1B2333, roughness:.35, metalness:.55,
            emissive:AM, emissiveIntensity:0, transparent:true}));
        b.position.copy(p); b.rotation.set(.5,a,.2); st.g.add(b); boxes.push(b); st.track(b.material);
        const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), p]),
          new THREE.LineBasicMaterial({color:AM, transparent:true, opacity:.12}));
        st.g.add(l); beams.push(l); st.track(l.material);
      }

      const TOK = 22;
      const tg = new THREE.BufferGeometry();
      tg.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(TOK*3),3));
      const toks = new THREE.Points(tg, new THREE.PointsMaterial({color:CY, size:.085,
        sizeAttenuation:true, transparent:true, opacity:.95, toneMapped:false}));
      st.g.add(toks); st.track(toks.material);
      const tk = Array.from({length:TOK},(_,i)=>({t:i/TOK, y:(Math.random()-.5)*.18}));

      st.tick = (t,dt)=>{
        st.g.rotation.y = Math.sin(t*.2)*.35;
        core.rotation.y = t*.6; core.rotation.x = t*.28;
        cage.rotation.y = -t*.35; cage.rotation.z = t*.2;
        core.material.emissiveIntensity = .45 + Math.sin(t*3.2)*.2;
        const pick = Math.floor(t*1.1)%K;
        boxes.forEach((b,i)=>{
          const on = i===pick?1:0;
          b.material.emissiveIntensity += (on*1.6 - b.material.emissiveIntensity)*.12;
          beams[i].material.opacity += ((on?.85:.10) - beams[i].material.opacity)*.12;
          b.rotation.y += dt*(i===pick?1.6:.25);
        });
        const arr = tg.attributes.position.array;
        tk.forEach((o,i)=>{
          o.t += dt*.42; if(o.t>1) o.t = 0;
          arr[i*3]   = -.2 + o.t*2.6;
          arr[i*3+1] = o.y + Math.sin(o.t*7 + i)*.06;
          arr[i*3+2] = Math.cos(o.t*5 + i)*.06;
        });
        tg.attributes.position.needsUpdate = true;
      };
    })();

    relight();


    /* ======================================================================
       Placement + choreography
       ====================================================================== */
    const M={x:0,y:0,sx:0,sy:0};
    on(window,"pointermove",e=>{ M.x=(e.clientX/innerWidth)*2-1; M.y=-((e.clientY/innerHeight)*2-1); },{passive:true});

    let W=0,H=0;
    function resize(){
      W=innerWidth; H=innerHeight;
      renderer.setPixelRatio(Math.min(devicePixelRatio||1, 1.6));
      renderer.setSize(W,H,true);
      camera.aspect=W/H; camera.updateProjectionMatrix();
    }
    on(window,"resize",()=>{resize();render();},{passive:true});
    resize();

    function visibleAt(z){
      const d = camera.position.z - z;
      const h = 2*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2)*d;
      return {h, w:h*camera.aspect};
    }

    let alpha=0, mode="hero";
    /* the cove panel is the plate minus its caption band — the figure and its
       shadow belong inside the panel, never over the caption */
    function panelRect(el){
      const r = el.getBoundingClientRect();
      const cap = el.querySelector(".cap");
      const capH = cap ? Math.max(0, r.bottom - cap.getBoundingClientRect().top) : 0;
      return {left:r.left, right:r.right, top:r.top, bottom:r.bottom-capH,
              width:r.width, height:Math.max(8, r.height-capH)};
    }
    function place(){
      let hit=null;
      for(const p of PLATES){
        const r = panelRect(p.el);
        if(r.width>4 && r.bottom>-80 && r.top<H+80){ hit={r, mode:p.mode}; break; }
      }
      if(!hit){ alpha=0; canvas.style.opacity="0"; canvas.style.clipPath="inset(100%)"; return false; }
      mode = hit.mode;
      const r = hit.r, cx = r.left+r.width/2, cy = r.top+r.height/2;

      const vb = visibleAt(backdrop.position.z);
      backdrop.position.x = (cx/W-.5)*vb.w;
      backdrop.position.y = -(cy/H-.5)*vb.h;
      backdrop.scale.set(r.width*(vb.w/W)*1.30, r.height*(vb.h/H)*1.34, 1);

      const v0 = visibleAt(0);
      world.position.x = (cx/W-.5)*v0.w;
      world.position.y = -(cy/H-.5)*v0.h;
      const upx = v0.h/H;                       /* world units per screen pixel */
      const short = Math.min(r.width, r.height);
      const ws = (short*0.30*upx)/1.35;
      world.scale.setScalar(ws);
      /* the panel measured in world-group units, so the figure can be fitted to it */
      FIT.w = r.width  * upx / ws;
      FIT.h = r.height * upx / ws;

      /* clip the full-screen canvas to the figure's box */
      const l = Math.max(0, r.left), tp = Math.max(0, r.top);
      const rt = Math.max(0, W - Math.min(W, r.right)), bt = Math.max(0, H - Math.min(H, r.bottom));
      canvas.style.clipPath = "inset(" + tp + "px " + rt + "px " + bt + "px " + l + "px round 16px)";

      const off = Math.max(0,-r.bottom+100)/200 + Math.max(0,r.top-H+100)/200;
      /* well past the plate: hide at once rather than fading over many frames,
         otherwise a fast scroll leaves the figure ghosted over the next section */
      if(off > 1.2){ alpha=0; canvas.style.opacity="0"; canvas.style.clipPath="inset(100%)"; return false; }
      alpha += (Math.max(0,Math.min(1,1-off)) - alpha)*.20;
      canvas.style.opacity = alpha.toFixed(3);
      return alpha>.01;
    }

    /* which step of the story is in the reading band */
    let step = 0, shownStep = -1;
    function readStep(){
      if(!stepEls.length) return;
      let best=0, bestD=1e9;
      stepEls.forEach((el,i)=>{
        const r = el.getBoundingClientRect();
        const d = Math.abs((r.top+r.height/2) - H*0.46);
        if(d<bestD){ bestD=d; best=i; }
      });
      step = best;
      stepEls.forEach((el,i)=> el.classList.toggle("on", i===step));
      if(step!==shownStep){
        shownStep = step;
        if(capEl) capEl.textContent = "Fig. 02." + String(step+1) + " — " + STAGE_NAMES[step];
        if(numEl) numEl.textContent = "0"+(step+1)+" / 05";
      }
    }
    on(window,"scroll", readStep, {passive:true});
    readStep();

    /* it is never sitting still: outside the story the mood cycles on its own */
    const CYCLE = ["happy","curious","idle","wow","proud","idle","love","happy","think","scan"];
    let ci=0, moodClock=2.0;
    PLATES.forEach(p=>{
      p.el.style.cursor="pointer";
      on(p.el,"click",()=>{
        const pick = CYCLE[Math.floor(Math.random()*CYCLE.length)];
        face.poke(); if(face.set(pick)) chirp.play("ping"); moodClock=3.4;
      });
    });

    /* the figure's own bounding box, so it can be centred and fitted rather
       than scaled by a number picked by eye */
    const FIGW = 4.15, FIGH = 3.45, FIGCX = .37, FIGCY = -.28;
    const FIT = {w:6, h:6};

    const wts = S.map(()=>0);
    const rTarget = new THREE.Vector3(), rPos = new THREE.Vector3(), _v = new THREE.Vector3();
    let rScale = .40, rScaleT = .90;
    let spin=0;

    function render(){ renderer.render(scene,camera); }

    let last = performance.now();
    function loop(now){
      const dt = Math.max(0, Math.min(.05,(now-last)/1000)); last = now;
      M.sx += (M.x-M.sx)*.05; M.sy += (M.y-M.sy)*.05;
      const on = place();
      if(on){
        const t = now/1000;

        /* fit the figure to the panel it is standing in */
        const fit = Math.min(FIT.h*.92/FIGH, FIT.w*.96/FIGW);
        if(mode==="story"){      rScaleT = fit*.30; rTarget.set(-FIT.w*.27, FIT.h*.23, .4); }
        else if(mode==="act"){   rScaleT = fit*.92; rTarget.set(0,0,0); }
        else {                   rScaleT = fit;     rTarget.set(0,0,0); }

        rPos.lerp(rTarget, Math.min(1,dt*3.2));
        rScale += (rScaleT-rScale)*Math.min(1,dt*3.2);
        /* centre the figure's box, not its origin */
        robot.position.set(rPos.x - FIGCX*rScale, rPos.y - FIGCY*rScale, rPos.z);
        robot.scale.setScalar(rScale);
        spin += (M.sx*.26 - spin)*Math.min(1,dt*2.2);
        robot.rotation.y = spin + Math.sin(t*.3)*.045;

        /* mood follows what you are reading; elsewhere it cycles */
        const STORY_MOOD = ["curious","focus","think","scan","proud"];
        let want;
        if(mode==="story"){ want = STORY_MOOD[step]; }
        else {
          moodClock -= dt;
          if(moodClock<=0){ ci=(ci+1)%CYCLE.length; moodClock = 2.6+Math.random()*2.0; }
          want = CYCLE[ci];
        }
        if(face.set(want)) chirp.play(
          (want==="proud"||want==="happy"||want==="wow"||want==="love") ? "up" :
          (want==="think"||want==="sleepy") ? "down" : "flat");
        face.update(dt, t, M.sx, M.sy, true);

        /* a hop, a head tilt and a squash whenever the mood changes */
        const mood = face.mood, pop = face.wobble;
        headGrp.rotation.z = lerp(headGrp.rotation.z, face.tilt, Math.min(1,dt*5)) + pop*Math.sin(t*23)*.05;
        headGrp.rotation.x = lerp(headGrp.rotation.x,
          (mood==="sleepy"? .16 : mood==="proud"? -.10 : 0), Math.min(1,dt*4));
        headGrp.position.y = .56 + Math.sin(t*1.05)*.022 + pop*Math.abs(Math.sin(t*17))*.07;
        bodyGrp.position.y = -.90 + pop*Math.abs(Math.sin(t*17))*.04;

        /* the arms: the left one is expressive, the right one holds the flag */
        const P = {idle:[.58,0], happy:[1.90,0], curious:[.70,.12], focus:[.44,-.10],
                   think:[.58,0], scan:[.50,-.06], wow:[1.20,.22], proud:[2.40,0],
                   sleepy:[.36,-.06], love:[1.60,.10]}[mood] || [.58,0];
        const wave = (mood==="happy") ? Math.sin(t*8)*.34 : 0;
        armL.pivot.rotation.z = lerp(armL.pivot.rotation.z, -(P[0]) - wave, Math.min(1,dt*5));
        armL.pivot.rotation.x = lerp(armL.pivot.rotation.x, P[1], Math.min(1,dt*5));
        /* the right arm stays where the flag can be carried, with a light sway */
        armR.pivot.rotation.z = lerp(armR.pivot.rotation.z, .48 + Math.sin(t*.9)*.03, Math.min(1,dt*4));
        armR.pivot.rotation.x = lerp(armR.pivot.rotation.x, -.06, Math.min(1,dt*4));

        /* the flag stays upright and simply follows the hand */
        if(flagRig){
          handR.getWorldPosition(_v); rig.worldToLocal(_v);
          flagRig.position.set(_v.x + .03, _v.y + .06, _v.z + .24);
          flagRig.rotation.z = Math.sin(t*.7)*.035;
        }
        if(flagGeo){
          const a = flagGeo.attributes.position, arr = a.array;
          for(let i=0;i<a.count;i++){
            const bx = flagBase[i*3], by = flagBase[i*3+1];
            const k = bx/.98;                         /* 0 at the pole, 1 at the fly */
            arr[i*3+2] = Math.sin(k*7.5 - t*4.6)*.125*k*k
                       + Math.sin(k*4.1 - t*3.1 + by*2.2)*.06*k;
            arr[i*3+1] = by + Math.sin(k*5.2 - t*3.8)*.035*k;
          }
          a.needsUpdate = true; flagGeo.computeVertexNormals();
        }

        /* stage crossfade */
        const active = (mode==="story") ? step : -1;
        for(let i=0;i<S.length;i++){
          const target = (i===active) ? 1 : 0;
          wts[i] += (target - wts[i]) * Math.min(1, dt*3.4);
          S[i].set(wts[i]);
          if(wts[i] > .012 && S[i].tick) S[i].tick(t, dt);
        }
        render();
      }
      if(!disposed) frame = requestAnimationFrame(loop);
    }

    if(RM){
      place(); readStep();
      robot.scale.setScalar(.90); face.set("happy"); face.update(.04,1.2,0,0,true);
      canvas.style.opacity=1; S.forEach((s,i)=>s.set(i===0?1:0)); render();
    } else frame = requestAnimationFrame(loop);
    if(options.onReady) options.onReady(); window.__ROBOT=robot;
    window.__DBG=()=>({rScale:rScale,FIT:FIT,mode:mode,pos:robot.position.toArray().map(v=>+v.toFixed(2))});

  return () => {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    cleanups.forEach((c) => c());
    delete window.__relight;
    renderer.dispose();
    if (envRT) envRT.dispose();
    pmrem.dispose();
    scene.traverse((o) => {
      if (o.isMesh || o.isInstancedMesh) {
        o.geometry?.dispose?.();
        const m = o.material;
        (Array.isArray(m) ? m : [m]).forEach((x) => {
          x?.map?.dispose?.();
          x?.dispose?.();
        });
      }
    });
  };
}
