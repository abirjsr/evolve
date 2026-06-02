import Script from "next/script";
import { ExternalScripts } from "@/components/ExternalScripts";

export const metadata = {
  title: "Evolve | Direction, Tech, Marketing",
  description:
    "Siamo nati developer. Il design ce lo siamo costruiti addosso. La tensione tra queste due anime e il nostro metodo. E il nostro vantaggio.",
  openGraph: {
    title: "Evolve | Direction, Tech, Marketing",
    description:
      "Siamo nati developer. Il design ce lo siamo costruiti addosso. La tensione tra queste due anime e il nostro metodo. E il nostro vantaggio.",
    images: [
      "https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/6980b1760e30021725cc1099_SOCIAL_IMAGE_MIE.png"
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Evolve | Direction, Tech, Marketing",
    description:
      "Siamo nati developer. Il design ce lo siamo costruiti addosso. La tensione tra queste due anime e il nostro metodo. E il nostro vantaggio.",
    images: [
      "https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/6980b1760e30021725cc1099_SOCIAL_IMAGE_MIE.png"
    ]
  },
  alternates: {
    canonical: "/",
    languages: {
      "x-default": "https://madeinevolve.com/",
      en: "https://madeinevolve.com/",
      it: "https://madeinevolve.com/it"
    }
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Made in Evolve",
  url: "/",
  description:
    "Made in Evolve is a digital studio that blends strategy, design, and technology to craft meaningful eCommerce experiences.",
  foundingDate: "2008-01-01",
  email: "info@madeinevolve.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Modena",
    addressCountry: "IT"
  },
  sameAs: [
    "https://forbes.it/2022/12/14/progetti-e-commerce-agency-settore-fashion",
    "https://www.pambianconews.com/2022/04/01/evolve-lecommerce-agency-cresce-del-78-con-partnership-a-provvigione-342942/",
    "https://forbes.it/2024/05/07/creativita-digitale-e-integrazione-tecnologica-unalleanza-strategica-definisce-il-futuro-digitale-di-engine",
    "https://www.breakmagazine.it/oggi-vi-parliamo-di-una-novita-nellambito-del-digital-e-del-fashion/"
  ],
  areaServed: "International"
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-wf-domain="madeinevolve.com"
      data-wf-page="68b55abeec0d2d0e60bc7691"
      data-wf-site="68b55abdec0d2d0e60bc766c"
      suppressHydrationWarning
    >
      <head>
        <link href="https://cdn.prod.website-files.com" rel="preconnect" crossOrigin="anonymous" />
        <link
          href="https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/css/made-in-evolve.webflow.shared.822554379.min.css"
          rel="stylesheet"
          type="text/css"
          integrity="sha384-giVUN5RyZJZOUq5NszWhuTSsX1xWXJ8aq5krT1PORdburNMEla+rkqOVbfzHlhGW"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="https://assets.slater.app/slater/18382/54365.css" />
        <link
          href="https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/69a6e6af8bead0f93e1b80b5_evolve-fav.png"
          rel="shortcut icon"
          type="image/x-icon"
        />
        <link
          href="https://cdn.prod.website-files.com/68b55abdec0d2d0e60bc766c/69a5a8be0a9b30ef53d12177_webclip.png"
          rel="apple-touch-icon"
        />
        <meta name="google" content="notranslate" />
        <style>{`@media (min-width:992px) {html.w-mod-js:not(.w-mod-ix) [data-w-id="80fc556d-7751-0e7e-947e-d3c2e848ef1c"] {-webkit-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}html.w-mod-js:not(.w-mod-ix) [data-w-id="80fc556d-7751-0e7e-947e-d3c2e848ef17"] {color:rgb(255,255,255);width:100%;}html.w-mod-js:not(.w-mod-ix) [data-w-id="80fc556d-7751-0e7e-947e-d3c2e848ef1f"] {-webkit-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}}`}</style>
        <Script id="typekit" src="https://use.typekit.net/woc3ozu.js" strategy="beforeInteractive" />
        <Script id="typekit-load" strategy="beforeInteractive">{`try{Typekit.load();}catch(e){}`}</Script>
        <Script id="webflow-html-flags" strategy="beforeInteractive">{`!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`}</Script>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body data-barba="wrapper" className="body">
        {children}
        <ExternalScripts />
      </body>
    </html>
  );
}
