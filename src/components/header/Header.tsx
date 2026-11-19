import { useState } from "react";
import Logo from "./Logo/Logo";
import Navigation from "./Navigation/Navigation";
import Actions from "./Actions/Actions";
import MobileMenuButton from "./MobileMenuButton/MobileMenuButton";
import MobileMenu from "./MobileMenu/MobileMenu";
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-20 bg-white">
      <div className="flex h-18 items-center  mx-auto w-full max-w-7xl px-4 justify-between sm:h-20">
        <Logo />
        <Navigation />
        <Actions />
        <MobileMenuButton menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      </div>

      {menuOpen && <MobileMenu setMenuOpen={setMenuOpen} />}
    </header>
  );
}
