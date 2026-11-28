import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CartHydration from "@/components/CartHydration";
import CookieBanner from "@/components/CookieBanner";
// Mide visitas de la tienda (sin cookies). No se carga en el panel /studio.
import { Analytics } from "@vercel/analytics/next";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CartHydration />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <CartDrawer />
      <CookieBanner />
      <Analytics />
    </>
  );
}
