"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const IDLE_LOAD_DELAY_MS = 4000;

export default function ThirdPartyScripts() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    let triggered = false;
    let timeoutId;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];

    const scheduleIdleLoad = () => {
      if (triggered) return;
      timeoutId = setTimeout(triggerLoad, IDLE_LOAD_DELAY_MS);
    };

    const cleanup = () => {
      events.forEach((eventName) => {
        window.removeEventListener(eventName, triggerLoad, { passive: true });
      });
      window.removeEventListener("load", scheduleIdleLoad);
      if (timeoutId) clearTimeout(timeoutId);
    };

    function triggerLoad() {
      if (triggered) return;
      triggered = true;
      setShouldLoad(true);
      cleanup();
    }

    events.forEach((eventName) => {
      window.addEventListener(eventName, triggerLoad, { passive: true });
    });

    if (document.readyState === "complete") {
      scheduleIdleLoad();
    } else {
      window.addEventListener("load", scheduleIdleLoad, { once: true });
    }

    return cleanup;
  }, []);

  if (!shouldLoad) return null;

  return (
    <>
      {/* GoConverto Chatbot Widget */}
      <Script
        id="goconverto-widget"
        src="https://widget.goconverto.com/widget.js"
        data-api-key="org-6adef5d741547784947496d3"
        strategy="afterInteractive"
      />

      {/* Microsoft Clarity */}
      <Script id="clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "sxa23gxkxm");
        `}
      </Script>

      {/* Facebook Pixel */}
      <Script id="fb-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1171875651343659');
          fbq('track', 'PageView');
        `}
      </Script>

      {/* Google Analytics */}
      <Script
        id="gtag-script"
        src="https://www.googletagmanager.com/gtag/js?id=G-WLPW8ML7V9"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-WLPW8ML7V9', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
