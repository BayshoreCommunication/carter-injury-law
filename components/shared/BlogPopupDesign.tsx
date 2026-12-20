"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { GoArrowUpRight } from "react-icons/go";
import { IoCall, IoCloseOutline } from "react-icons/io5";
import Link from "next/link";

export default function BlogPopupDesign() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const isBlogRoute = pathname === "/blog" || pathname.startsWith("/blog/");

    if (isBlogRoute) {
      timeoutId = setTimeout(() => {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        setIsVisible(true);
      }, 10000);
    } else {
      setIsVisible(false);
    }

    return () => clearTimeout(timeoutId);
  }, [pathname]);

  useEffect(() => {
    if (!isVisible) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVisible(false);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Free Consultation Offer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        className="relative max-w-[600px] w-full rounded-md overflow-hidden shadow-lg border border-gray-300 mx-3 md:mx-0"
      >
        {/* Top Section */}
        <div className="bg-[#0D3E8A] text-white flex relative pt-8 md:pt-20 pl-10 pr-10">
          <div className="flex-1">
            <p className="text-xl md:text-3xl font-bold capitalize">
              Click to start your free consultation
            </p>
            <p className="!mt-1 md:!mt-2 lg:!mt-4 text-xs md:text-base font-normal tracking-wide">
              OUR TEAM IS AVAILABLE 24/7
            </p>
          </div>
          <div className="ml-4 flex-1">
            <Image
              height={318}
              width={400}
              src="/assets/homepage/carter.webp"
              alt="David Carter - Free Consultation"
              sizes="(max-width: 768px) 180px, 280px"
              className="w-[400px] h-auto scale-x-[-1]"
            />
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close consultation popup"
            className="absolute top-2 right-2 border border-white rounded-full p-0 md:p-1 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white"
            onClick={handleClose}
          >
            <IoCloseOutline className="size-5 text-white" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Section */}
        <Link
          href="tel:+18139220228"
          className="bg-[#CE2523] px-4 py-3 flex items-center justify-center space-x-2 md:space-x-4 text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
        >
          <div className="bg-white p-2 rounded-full">
            <IoCall className="size-5 text-[#CE2523]" aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold text-base md:text-xl">
              CALL DAVID CARTER <br /> RIGHT NOW
            </p>
          </div>
          <GoArrowUpRight className="size-6 text-white" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
