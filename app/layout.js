import Footer from "@/components/Footer";
import MainNavbar from "@/components/MainNavbar";
import ScrollToTopButton from "@/components/shared/ScrollToTopButton";
import ThirdPartyScripts from "@/components/shared/ThirdPartyScripts";
import dynamic from "next/dynamic";
import { Montserrat } from "next/font/google";
import "./globals.css";

const BlogPopupDesign = dynamic(
  () => import("@/components/shared/BlogPopupDesign"),
  { ssr: false }
);

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
});

const FB_NOSCRIPT_PIXEL =
  '<img height="1" width="1" alt="" style="display:none" src="https://www.facebook.com/tr?id=1171875651343659&amp;ev=PageView&amp;noscript=1" />';

export const metadata = {
  metadataBase: new URL("https://www.carterinjurylaw.com"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <div className="overflow-x-clip text-black bg-white">
          <MainNavbar />
          <BlogPopupDesign />
          {children}
          <Footer />
        </div>

        <ScrollToTopButton />
        <ThirdPartyScripts />

        {/* Facebook Pixel NoScript (raw HTML prevents React 18 eager preload hoisting) */}
        <noscript dangerouslySetInnerHTML={{ __html: FB_NOSCRIPT_PIXEL }} />
      </body>
    </html>
  );
}
