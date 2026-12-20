"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import SectionLayout from "./SectionLayout";
import { testimonialsData } from "@/config/testimonialsData";

const AUTOPLAY_INTERVAL_MS = 4000;
const SWIPE_THRESHOLD_PX = 40;

const TestimonialSlideSection = ({ className = "" }) => {
  const items = testimonialsData || [];
  const total = items.length;
  const [sliderIndex, setSliderIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (event) => setPrefersReducedMotion(event.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setSliderIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setSliderIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  const isPaused = isHovered || isFocused || prefersReducedMotion;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(handleNext, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, total, handleNext]);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const deltaX = start.x - touch.clientX;
    const deltaY = start.y - touch.clientY;
    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD_PX ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      return;
    }
    if (deltaX > 0) handleNext();
    else handlePrev();
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const currentTestimonial = items[sliderIndex];

  if (total === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className={`shadow-[rgba(0,0,0,.5)_0px_0px_10px] my-6 md:my-8 bg-white ${className}`}
    >
      <SectionLayout>
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartRef.current = null;
          }}
          className="w-full lg:w-[80%] text-center mx-auto flex flex-col gap-6 lg:gap-10 py-10 min-h-[180px] justify-center"
        >
          <p className="text-lg md:text-2xl lg:text-3xl font-semibold italic">
            &ldquo;{currentTestimonial?.review}&rdquo;
          </p>
        </div>

        <div className="flex items-center gap-x-8 justify-center mt-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client testimonial"
            className="text-gray-700 hover:text-gray-950 p-3 border border-gray-600 rounded-full transition-colors"
          >
            <IoIosArrowBack size={24} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-8 justify-center">
            <div>
              <div className="font-bold text-gray-800 text-center w-[190px]">
                {currentTestimonial?.name}
              </div>
              <div className="flex justify-center items-center">
                <span className="sr-only">5 out of 5 stars</span>
                <span aria-hidden="true" className="flex">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className="text-yellow-600 text-xl">
                      &#9733;
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client testimonial"
            className="text-gray-700 hover:text-gray-950 p-3 border border-gray-600 rounded-full transition-colors"
          >
            <IoIosArrowForward size={24} aria-hidden="true" />
          </button>
        </div>
      </SectionLayout>
    </div>
  );
};

export default TestimonialSlideSection;
