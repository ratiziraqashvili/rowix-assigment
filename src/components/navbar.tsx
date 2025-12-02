import { MenuIcon } from "lucide-react";
import Logo from "../../public/Logo.svg";
import { Button } from "./button";
import { useState } from "react";

type NavItem = {
  id: string;
  text: string;
};

const navItems: NavItem[] = [
  { id: "home", text: "home" },
  { id: "services", text: "services" },
  { id: "projects", text: "projects" },
  { id: "about", text: "about" },
  { id: "careers", text: "careers" },
  { id: "blogs", text: "blogs" },
  { id: "contact us", text: "contact us" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <nav className="rounded-2xl border border-[#1C1C21] bg-[#1A1A1A] py-6 pr-6 pl-[50px] flex items-center justify-between ">
      <div>
        <img src={Logo} alt="Logo" className="h-6 w-auto" />
      </div>
      <div className="xl:flex hidden">
        <ul className="flex gap-2.5 items-center">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={"#" + item.id}>
                <Button
                  type={item.id === "contact us" ? "secondary" : "primary"}
                  text={item.text}
                  py={18}
                  px={24}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div
        className="xl:hidden rounded-full p-2 hover:bg-[#2A2A2A] transition cursor-pointer"
        onClick={toggleMenu}
      >
        <MenuIcon />
      </div>
      {isMenuOpen && (
        <ul className="fixed z-50 top-0 xl:hidden bg-[#1A1A1A] bg-opacity-90 w-full left-0 h-full grid grid-rows-7 text-center pt-10">
          {navItems.map((item) => (
            <a onClick={() => setIsMenuOpen(false)} href={"#" + item.id}>
              <li className="uppercase" key={item.id}>
                {item.text}
              </li>
            </a>
          ))}
        </ul>
      )}
    </nav>
  );
};
