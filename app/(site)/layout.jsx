import Header from "@/components/Header";
import { CartProvider } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import CartBar from "@/components/CartBar";

export default function SiteLayout({ children }) {
  return (
    <>
      <a className="skip-link" href="#content">پرش به محتوا</a>
      <CartProvider>
        <Header />
        <div id="content">{children}</div>
        <CartDrawer />
        <CartBar />
      </CartProvider>
    </>
  );
}
