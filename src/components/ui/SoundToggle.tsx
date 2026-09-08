"use client";

/**
 * The label is owned by the 3D scene, which holds the AudioContext: it
 * rewrites this button's text when the chirps are switched on or off.
 */
export function SoundToggle() {
  return (
    <button className="lbl snd" id="sndbtn" type="button">
      Sound off
    </button>
  );
}
