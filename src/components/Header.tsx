"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { nav, divisions, divisionPath } from "@/data/site";
import { wrap, gold, button } from "@/lib/styles";
import { Icon } from "./Icon";
import { Link } from "./Link";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();

  return <HeaderContent key={path} path={path} />;
}

function HeaderContent({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    setOpen(false);
    setDropdown(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-white/15 text-white transition-colors duration-300 ${
        scrolled || path !== "/" || open || dropdown
          ? "bg-navy"
          : "bg-[#0a1527]/30"
      }`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setDropdown(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (dropdown) toggle.current?.focus();
          else if (open) mobileToggle.current?.focus();

          close();
        }
      }}
    >
      {/* =========================================
          MAIN HEADER
      ========================================= */}

      <div
        className={`${wrap} flex h-[76px] items-center justify-between gap-2 lg:gap-5`}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={close}
          className="inline-flex min-h-11 shrink-0 items-center"
        >
          <Logo />
        </Link>

        {/* =========================================
            DESKTOP NAVIGATION
        ========================================= */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {nav.map(([label, to]) =>
            to === "/divisions" ? (
              <div className="relative" key={to}>
                <button
                  ref={toggle}
                  aria-expanded={dropdown}
                  aria-controls="division-menu"
                  onClick={() => setDropdown(!dropdown)}
                  className={`flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold hover:text-[#e0bd76] ${
                    path === to ||
                    divisions.some(
                      (d) => divisionPath(d.id) === path
                    )
                      ? gold
                      : ""
                  }`}
                >
                  {label}
                  <Icon name="down" size={14} />
                </button>

                {/* Divisions Dropdown */}
                {dropdown && (
                  <div
                    id="division-menu"
                    className="absolute top-full left-[-18px] w-64 border border-white/15 bg-navy p-2 shadow-xl"
                  >
                    {[
                      ["All divisions", to],
                      ...divisions.map((d) => [
                        d.name,
                        divisionPath(d.id),
                      ]),
                      [
                        "Institutional Partnerships",
                        "/partnerships",
                      ],
                    ].map(([name, href]) => (
                      <Link
                        key={href}
                        to={href}
                        active={path === href}
                        onClick={close}
                        className="flex min-h-11 items-center px-3 text-sm hover:bg-white/10"
                      >
                        {name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={to}
                to={to}
                active={path === to}
                onClick={close}
                className={`relative flex min-h-11 items-center whitespace-nowrap text-sm font-semibold hover:text-[#e0bd76] ${
                  path === to
                    ? `${gold} after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gold`
                    : ""
                }`}
              >
                {label}
              </Link>
            )
          )}
        </nav>

        {/* =========================================
            DESKTOP CONTACT US BUTTON
            Hidden on Mobile and Tablet
        ========================================= */}

        <div className="hidden shrink-0 lg:block">
          <Link
            to="/contact"
            onClick={close}
            className={`${button} whitespace-nowrap border-gold ${gold} hover:bg-gold hover:text-navy`}
          >
            Contact Us
            <Icon name="arrow" size={15} />
          </Link>
        </div>

        {/* =========================================
            MOBILE HEADER ACTIONS
            Hidden on Desktop
        ========================================= */}

        <div className="flex shrink-0 items-center gap-1 lg:hidden">

          {/* Mobile Contact Us Icon */}
          <Link
            to="/contact"
            onClick={close}
            aria-label="Contact Us"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-gold text-[#e4c78c] transition-colors duration-300 hover:bg-gold hover:text-navy"
          >
            <Phone size={19} strokeWidth={1.8} />
          </Link>

          {/* Mobile Hamburger Menu */}
          <button
            ref={mobileToggle}
            className="grid size-11 shrink-0 cursor-pointer place-items-center text-white transition-colors hover:text-[#e4c78c]"
            aria-label={
              open ? "Close navigation" : "Open navigation"
            }
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon
              name={open ? "close" : "menu"}
              size={25}
            />
          </button>
        </div>
      </div>

      {/* =========================================
          MOBILE NAVIGATION MENU
      ========================================= */}

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className={`${wrap} max-h-[calc(100dvh-76px)] overflow-auto border-t border-white/15 py-3 lg:hidden`}
        >
          {[
            ...nav,
            ...divisions.map((d) => [
              d.name,
              divisionPath(d.id),
            ]),
            ["Institutional Partnerships", "/partnerships"],
            ["Contact Us", "/contact"],
          ].map(([label, to]) => (
            <Link
              key={to}
              to={to}
              active={to === path}
              onClick={close}
              className={`flex min-h-11 items-center text-sm ${
                to === path ? gold : "text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}