import Script from "next/script";
import site from "@/data/site.json";

/**
 * Google Analytics 4.
 *
 * Hand-rolled rather than pulled from `@next/third-parties`: the site is a
 * single static page, so there are no route changes for that package to
 * instrument, and the snippet below is smaller than the dependency wrapping it.
 *
 * Renders nothing until site.json carries a measurement ID. A fork, a preview
 * build or a local run therefore never reports into someone else's property —
 * and the site keeps working with no analytics at all.
 */
export function Analytics() {
  const id = site.gaId;
  if (!id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
