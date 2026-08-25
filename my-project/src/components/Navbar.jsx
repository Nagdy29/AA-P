import { useState } from "react";
import {
  Link,
  NavLink,
} from "react-router-dom";

import {
  FiMenu,
  FiX,
  FiShoppingBag,
  FiSearch,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";

function Navbar() {
  const [open, setOpen] = useState(false);

  const { totalItems } = useCart();

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition ${
      isActive
        ? "text-[#a9677b]"
        : "text-[#5f5056] hover:text-[#a9677b]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#f1e5e9] bg-[#fffafc]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

        <Link
          to="/"
          className="group flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d7a0b0] to-[#8f5d70] text-lg font-extrabold tracking-widest text-white shadow-lg transition group-hover:-rotate-3 group-hover:scale-105">
            AA
          </div>

          <div className="hidden sm:block">
            <h1 className="text-[15px] font-extrabold">
              أماني عبدالرحمن
            </h1>

            <p className="text-[9px] tracking-[3px] text-[#a77a88]">
              FASHION & ACCESSORIES
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink
            to="/"
            className={linkClass}
          >
            الرئيسية
          </NavLink>

          <NavLink
            to="/products"
            className={linkClass}
          >
            المنتجات
          </NavLink>

          <Link
            to="/products?category=ملابس"
            className="text-sm font-semibold text-[#5f5056] hover:text-[#a9677b]"
          >
            ملابس
          </Link>

          <Link
            to="/products?category=شنط"
            className="text-sm font-semibold text-[#5f5056] hover:text-[#a9677b]"
          >
            شنط
          </Link>

          <Link
            to="/products?category=إكسسوارات"
            className="text-sm font-semibold text-[#5f5056] hover:text-[#a9677b]"
          >
            إكسسوارات
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#f0e1e6] bg-white text-[#715b64] sm:flex">
            <FiSearch />
          </button>

          <Link
            to="/cart"
            className="relative flex h-11 items-center gap-2 rounded-full bg-[#30262b] px-4 text-white transition hover:-translate-y-1 hover:bg-[#a9677b]"
          >
            <FiShoppingBag />

            <span className="hidden text-xs sm:block">
              السلة
            </span>

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d79cad] px-1 text-[9px] font-bold">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f0e1e6] bg-white md:hidden"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#f1e5e9] bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              الرئيسية
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              المنتجات
            </NavLink>

            <Link
              to="/products?category=ملابس"
              onClick={() => setOpen(false)}
              className="text-sm"
            >
              ملابس
            </Link>

            <Link
              to="/products?category=شنط"
              onClick={() => setOpen(false)}
              className="text-sm"
            >
              شنط
            </Link>

            <Link
              to="/products?category=إكسسوارات"
              onClick={() => setOpen(false)}
              className="text-sm"
            >
              إكسسوارات
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;