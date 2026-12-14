import { useState } from "react";
import Actions from "./actions/Actions";
import Logo from "./logo/Logo";
import MenuMobile from "./menuMobile/menuMobile";
import MobileButtonMenu from "./mobileButtonMenu/MobileButtonMenu";
import Navigation from "./navigation/Navigation";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-20 bg-white">
      <div className="flex h-18 items-center mx-auto w-full max-w-7xl px-4 justify-between sm:h-20">
        <Logo />
        <Navigation />
        <Actions />
        <MobileButtonMenu open={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
      </div>

      {menuOpen && <MenuMobile onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
