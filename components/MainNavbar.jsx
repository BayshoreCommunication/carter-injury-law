"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoCall } from "react-icons/io5";
import { NAV_MENU_ITEMS } from "@/config/navMenuData";

const ChevronIcon = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`size-5 font-black transform transition-transform duration-200 ${className}`}
  >
    <path
      fillRule="evenodd"
      d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
      clipRule="evenodd"
    />
  </svg>
);

const MainNavbar = () => {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setActiveMenu(null);
    setActiveSubMenu(null);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setActiveSubMenu(null);
        setIsMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveMenu(null);
        setActiveSubMenu(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const handleMouseLeave = () => {
    setActiveMenu(null);
    setActiveSubMenu(null);
  };

  const toggleMenu = (index) => {
    setActiveMenu((prev) => (prev === index ? null : index));
    setActiveSubMenu(null);
  };

  const toggleSubMenu = (subIndex) => {
    setActiveSubMenu((prev) => (prev === subIndex ? null : subIndex));
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 left-0 w-full z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      {/* Desktop Top Utility Bar */}
      <div className="bg-gradient-to-r from-[#1E2538] from-50% to-primary to-50% border-b border-white/20 hidden md:block">
        <div className="flex px-4 md:px-6 2xl:px-0 2xl:container mx-auto">
          <div className="w-[70%] lg:w-[82%] xl:w-[82%] 2xl:w-[68%] border-t-[100px] border-t-[#1E2538] border-r-[50px] border-r-transparent relative">
            <div className="absolute top-0 bottom-0 -mt-20 text-white w-full">
              <div className="flex items-center justify-center gap-x-10">
                <Link href="/" aria-label="Carter Injury Law Home">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/site-logo/logo.webp"
                    alt="Carter Injury Law Logo"
                    width={400}
                    height={48}
                    decoding="async"
                    className="cursor-pointer w-[320px] xl:w-[400px] h-auto"
                  />
                </Link>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/shared/achievement.webp"
                  alt="Carter Injury Law Awards and Legal Recognitions"
                  width={400}
                  height={46}
                  loading="lazy"
                  decoding="async"
                  className="hidden lg:block lg:w-[240px] xl:w-[400px] h-auto mx-auto"
                />
              </div>
            </div>
          </div>

          <div className="w-[35%] xl:w-[35%] 2xl:w-[32%] flex items-center justify-end">
            <div className="flex items-center justify-center gap-x-8">
              <div className="hidden lg:block shrink-0">
                <p className="text-white font-bold text-lg 2xl:text-xl text-center leading-tight">
                  Call US <br />
                  24/7
                </p>
              </div>
              <div className="text-center">
                <p className="text-white font-medium text-[14px] 2xl:text-lg">
                  Free Confidential case Evaluation
                </p>
                <Link
                  href="tel:+18139220228"
                  className="text-white font-semibold text-xl xl:text-2xl 2xl:text-3xl mt-1 xl:mt-0 underline flex items-center justify-center gap-2"
                >
                  <IoCall size="24" aria-hidden="true" /> (813) 922-0228
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav aria-label="Primary Navigation" className="bg-primary">
        {/* Desktop Navigation */}
        <div
          className="container py-2 hidden md:flex h-[75px] items-center justify-center"
          onMouseLeave={handleMouseLeave}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              handleMouseLeave();
            }
          }}
        >
          <ul className="flex items-center justify-center space-x-6 xl:space-x-14 list-none">
            {NAV_MENU_ITEMS.map((menuItem, index) => {
              const isOpen = activeMenu === index;
              const isLinkWithDropdown =
                menuItem.subMenu &&
                (menuItem.title === "FAQs" || menuItem.title === "Our Team");

              return (
                <li
                  key={menuItem.title}
                  onMouseEnter={() => {
                    setActiveMenu(index);
                    setActiveSubMenu(null);
                  }}
                  className={`relative group cursor-pointer nav-item text-md md:text-[18px] font-medium uppercase ${
                    isOpen ? "border-b-2 border-white" : ""
                  } hover:text-white`}
                >
                  {menuItem.subMenu ? (
                    isLinkWithDropdown ? (
                      <div className="flex items-center space-x-1">
                        <Link
                          href={menuItem.slug}
                          className={`${
                            pathname === menuItem.slug
                              ? "border-b-2 border-white"
                              : ""
                          }`}
                        >
                          {menuItem.title}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-label={`Toggle ${menuItem.title} submenu`}
                          onClick={() => toggleMenu(index)}
                          className="inline-flex items-center text-white focus:outline-none focus:ring-2 focus:ring-white rounded"
                        >
                          <ChevronIcon
                            className={`text-white ${
                              isOpen ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleMenu(index)}
                        className="flex items-center justify-between space-x-1 uppercase"
                      >
                        <span>{menuItem.title}</span>
                        <ChevronIcon
                          className={`text-white ${
                            isOpen ? "rotate-0" : "rotate-180"
                          }`}
                        />
                      </button>
                    )
                  ) : (
                    <Link
                      href={menuItem.slug}
                      className={`block ${
                        pathname === menuItem.slug
                          ? "border-b-2 border-white"
                          : ""
                      }`}
                    >
                      {menuItem.title}
                    </Link>
                  )}

                  {menuItem.subMenu && isOpen && (
                    <ul
                      className={`absolute top-full ${
                        index >= NAV_MENU_ITEMS.length / 2
                          ? "right-0"
                          : "left-0"
                      } bg-white mt-5 rounded shadow-lg border text-lg min-w-[300px] font-semibold py-4 list-none m-0 capitalize before:content-[''] before:absolute before:-top-6 before:inset-x-0 before:h-6`}
                    >
                      {menuItem.subMenu.map((subMenuItem, subIndex) => {
                        const isSubOpen = activeSubMenu === subIndex;
                        return (
                          <li
                            key={`${menuItem.title}-${subMenuItem.title}`}
                            onMouseEnter={() => setActiveSubMenu(subIndex)}
                            className="group border-b last:border-b-0"
                          >
                            {subMenuItem.subList ? (
                              <button
                                type="button"
                                aria-expanded={isSubOpen}
                                onClick={() => toggleSubMenu(subIndex)}
                                className={`text-black px-4 py-2 w-full text-left flex items-center justify-between ${
                                  isSubOpen ? "text-red-700" : ""
                                }`}
                              >
                                <span>{subMenuItem.title}</span>
                                <ChevronIcon
                                  className={
                                    isSubOpen
                                      ? "text-red-700 rotate-180"
                                      : "text-black rotate-90"
                                  }
                                />
                              </button>
                            ) : (
                              <Link
                                onClick={handleMouseLeave}
                                href={subMenuItem.slug}
                                className={`block px-4 py-2 ${
                                  pathname === subMenuItem.slug
                                    ? "text-primary"
                                    : "text-black hover:text-primary"
                                }`}
                              >
                                {subMenuItem.title}
                              </Link>
                            )}

                            {subMenuItem.subList && isSubOpen && (
                              <ul className="absolute top-0 right-0 translate-x-full min-h-full max-h-[calc(100vh-210px)] overflow-y-auto bg-white rounded shadow-lg border text-lg min-w-[300px] font-semibold capitalize list-none">
                                {subMenuItem.subList.map((item) => (
                                  <li key={item.slug}>
                                    <Link
                                      onClick={handleMouseLeave}
                                      href={`/areas-of-practice/${item.slug}`}
                                      className="block py-2 px-3 text-black hover:text-red-700"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden relative z-50">
          <div className="flex items-center justify-between px-4 py-3 bg-primary">
            <Link href="/" aria-label="Carter Injury Law Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/site-logo/logo-mobile.webp"
                alt="Carter Injury Law Logo"
                width={260}
                height={31}
                decoding="async"
                className="w-[240px] sm:w-[260px] h-auto"
              />
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="p-2 text-white focus:outline-none focus:ring-2 focus:ring-white rounded"
            >
              {isMenuOpen ? (
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {isMenuOpen && (
            <ul
              id="mobile-nav-menu"
              className="block md:hidden space-y-2 p-4 text-black bg-white shadow-xl border-t list-none w-full max-h-[80vh] overflow-y-auto"
            >
              {NAV_MENU_ITEMS.map((menuItem, index) => {
                const isLinkWithDropdown =
                  menuItem.subMenu &&
                  (menuItem.title === "FAQs" || menuItem.title === "Our Team");

                return (
                  <li
                    key={menuItem.title}
                    className="text-lg font-semibold list-none border-b border-gray-100 pb-2 last:border-b-0"
                  >
                    {menuItem.subMenu ? (
                      isLinkWithDropdown ? (
                        <div className="flex items-center justify-between py-1">
                          <Link
                            onClick={() => setIsMenuOpen(false)}
                            href={menuItem.slug}
                            className={`hover:text-primary ${
                              pathname === menuItem.slug
                                ? "text-primary"
                                : "text-black"
                            }`}
                          >
                            {menuItem.title}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={activeMenu === index}
                            aria-label={`Toggle ${menuItem.title} submenu`}
                            onClick={() => toggleMenu(index)}
                            className="p-1"
                          >
                            <ChevronIcon
                              className={
                                activeMenu === index ? "rotate-180" : "rotate-0"
                              }
                            />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          aria-expanded={activeMenu === index}
                          onClick={() => toggleMenu(index)}
                          className="w-full text-left flex items-center justify-between py-1"
                        >
                          <span>{menuItem.title}</span>
                          <ChevronIcon
                            className={
                              activeMenu === index ? "rotate-180" : "rotate-0"
                            }
                          />
                        </button>
                      )
                    ) : (
                      <Link
                        onClick={() => setIsMenuOpen(false)}
                        href={menuItem.slug}
                        className={`block py-1 hover:text-primary ${
                          pathname === menuItem.slug
                            ? "text-primary"
                            : "text-black"
                        }`}
                      >
                        {menuItem.title}
                      </Link>
                    )}

                    {menuItem.subMenu && activeMenu === index && (
                      <ul className="mt-2 space-y-2">
                        {menuItem.subMenu.map((subMenuItem, subIndex) => (
                          <li
                            key={`${menuItem.title}-${subMenuItem.title}`}
                            className="list-none text-black"
                          >
                            {subMenuItem.subList ? (
                              <button
                                type="button"
                                aria-expanded={activeSubMenu === subIndex}
                                onClick={() => toggleSubMenu(subIndex)}
                                className="flex items-center justify-between w-full pl-3 py-1 text-base"
                              >
                                <span>{subMenuItem.title}</span>
                                <ChevronIcon
                                  className={
                                    activeSubMenu === subIndex
                                      ? "rotate-180"
                                      : "rotate-0"
                                  }
                                />
                              </button>
                            ) : (
                              <Link
                                onClick={() => setIsMenuOpen(false)}
                                href={subMenuItem.slug}
                                className={`block py-1 hover:text-primary pl-3 text-base ${
                                  pathname === subMenuItem.slug
                                    ? "text-primary"
                                    : "text-black"
                                }`}
                              >
                                {subMenuItem.title}
                              </Link>
                            )}

                            {subMenuItem.subList &&
                              activeSubMenu === subIndex && (
                                <ul className="mt-1 space-y-1 text-sm list-none w-full">
                                  {subMenuItem.subList.map((item) => (
                                    <li
                                      key={item.slug}
                                      className="list-none w-full"
                                    >
                                      <Link
                                        onClick={() => setIsMenuOpen(false)}
                                        href={`/areas-of-practice/${item.slug}`}
                                        className="block py-1.5 text-gray-800 hover:text-red-600 pl-6"
                                      >
                                        {item.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
};

export default React.memo(MainNavbar);
