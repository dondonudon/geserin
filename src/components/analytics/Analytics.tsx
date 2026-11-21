'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { analytics } from '@/config/site';
import { initAttribution } from '@/lib/tracking';

/**
 * Loads only the tags that actually have an ID configured.
 * Empty env values mean "marketing has not connected this platform yet" —
 * nothing is requested and every tracking call becomes a harmless no-op.
 */
export function Analytics() {
  useEffect(() => {
    initAttribution();
  }, []);

  const googleTagId =
    analytics.gaMeasurementId || analytics.googleAdsSendTo.split('/')[0] || '';
  const adsConfigId = analytics.googleAdsSendTo.split('/')[0] || '';

  const gtagInit = `
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    ${analytics.gaMeasurementId ? `window.gtag('config', ${JSON.stringify(analytics.gaMeasurementId)});` : ''}
    ${adsConfigId ? `window.gtag('config', ${JSON.stringify(adsConfigId)});` : ''}
  `;

  const metaPixel = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window,document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', ${JSON.stringify(analytics.metaPixelId)});
    fbq('track', 'PageView');
  `;

  const gtmSrc = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(analytics.gtmId)}`;

  return (
    <>
      {analytics.gtmId ? (
        <Script id="gtm-loader" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          '${gtmSrc}'+dl;f.parentNode.insertBefore(j,f);})
          (window,document,'script','dataLayer','${analytics.gtmId}');`}
        </Script>
      ) : null}

      {analytics.gtmId ? (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(analytics.gtmId)}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
      ) : null}

      {googleTagId ? (
        <Script
          id="gtag-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`}
          strategy="afterInteractive"
        />
      ) : null}

      {googleTagId ? (
        <Script id="gtag-init" strategy="afterInteractive">
          {gtagInit}
        </Script>
      ) : null}

      {analytics.metaPixelId ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {metaPixel}
        </Script>
      ) : null}
    </>
  );
}
