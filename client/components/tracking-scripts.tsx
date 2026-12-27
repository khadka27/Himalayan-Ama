"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"

const GTM_ID = "GTM-N6Z4K9XS"
const CLARITY_ID = "zzhyk8nqym"

/** Google Tag Manager and Microsoft Clarity, for the public site only. */
export function TrackingScripts() {
    const pathname = usePathname()

    // Clarity records sessions, and admin screens show guests' personal details.
    if (pathname?.startsWith("/admin")) return null

    return (
        <>
            <Script id="gtag-init" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
            </Script>
            <Script
                id="gtm-script"
                src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
                strategy="afterInteractive"
            />
            {/* Not id="clarity": that would define window.clarity and break the snippet. */}
            <Script id="clarity-init" strategy="afterInteractive">
                {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
            </Script>
        </>
    )
}
