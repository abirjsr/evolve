import Script from "next/script";

const scripts = [
  {
    id: "jquery",
    src: "https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=68b55abdec0d2d0e60bc766c",
    integrity: "sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=",
    crossOrigin: "anonymous"
  },
  {
    id: "webflow-chunk-a",
    src: "https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/js/webflow.schunk.a3140c51201be139.js",
    integrity: "sha384-r35yfvOfybU/mILj9Tw1FMRySFfkayvZnU401HuWMJTJLdwzFgXRMWr4whQiMCTC",
    crossOrigin: "anonymous"
  },
  {
    id: "webflow-chunk-b",
    src: "https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/js/webflow.schunk.0e072b05b5f2a6ed.js",
    integrity: "sha384-uKSRuNV4LINhP7N/wibkoCkyeVR7WuotO3b9mWR27sfO+xFpBNN9acUm3R1Mitsz",
    crossOrigin: "anonymous"
  },
  {
    id: "webflow-main",
    src: "https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/js/webflow.6badf756.9ebd091b7f5ac351.js",
    integrity: "sha384-tmwaqd2M8XvSYOaXZ38uHgTSbe5RFF4WV3bfDehNFlrtN9RVVMfIMEF++/GkQb2z",
    crossOrigin: "anonymous"
  },
  { id: "gsap-cdn", src: "https://cdn.prod.website-files.com/gsap/3.15.0/gsap.min.js" },
  { id: "gsap-flip", src: "https://cdn.prod.website-files.com/gsap/3.15.0/Flip.min.js" },
  { id: "gsap-split-text", src: "https://cdn.prod.website-files.com/gsap/3.15.0/SplitText.min.js" },
  { id: "gsap-custom-ease", src: "https://cdn.prod.website-files.com/gsap/3.15.0/CustomEase.min.js" },
  { id: "gsap-scroll-to", src: "https://cdn.prod.website-files.com/gsap/3.15.0/ScrollToPlugin.min.js" },
  { id: "gsap-scramble", src: "https://cdn.prod.website-files.com/gsap/3.15.0/ScrambleTextPlugin.min.js" },
  { id: "gsap-scroll-trigger", src: "https://cdn.prod.website-files.com/gsap/3.15.0/ScrollTrigger.min.js" },
  { id: "barba", src: "https://cdn.jsdelivr.net/npm/@barba/core@2.10.3/dist/barba.umd.min.js" },
  { id: "gsap-jsdelivr", src: "https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js" },
  { id: "lenis", src: "https://unpkg.com/lenis@1.3.17/dist/lenis.min.js" },
  { id: "slater", src: "https://assets.slater.app/slater/18382/56925.js" },
  { id: "split-type", src: "https://unpkg.com/split-type" },
  { id: "circletype", src: "https://cdn.jsdelivr.net/npm/circletype@2.3.0/dist/circletype.min.js" },
  { id: "hls", src: "https://cdn.jsdelivr.net/npm/hls.js@1.6.11" },
  { id: "smooothy", src: "https://unpkg.com/smooothy" }
];

export function ExternalScripts() {
  return (
    <>
      <Script id="facebook-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.agent='plwebflow';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('consent', 'revoke');fbq('init', '445999716255324');fbq('track', 'PageView');`}</Script>
      <Script id="google-tag-manager" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PDRD39H');`}</Script>
      {scripts.map((script) => (
        <Script key={script.id} strategy="afterInteractive" {...script} />
      ))}
      <Script id="gsap-register" strategy="afterInteractive">{`if (window.gsap) { gsap.registerPlugin(Flip,SplitText,CustomEase,ScrollToPlugin,ScrambleTextPlugin,ScrollTrigger); }`}</Script>
      <Script id="unicorn-studio" strategy="afterInteractive">{`!function(){var u=window.UnicornStudio;if(u&&u.init){if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){u.init()})}else{u.init()}}else{window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.3/dist/unicornStudio.umd.js",i.onload=function(){if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){UnicornStudio.init()})}else{UnicornStudio.init()}},(document.head||document.body).appendChild(i)}}();`}</Script>
    </>
  );
}
