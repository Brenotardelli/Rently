import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../footer/Footer";
import { Header } from "../header/Header";

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash && !hash.includes("=")) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div>
      <a className="sr-only focus:not-sr-only" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
