"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionLayout from "./SectionLayout";
import LiteYouTubeEmbed from "./LiteYouTubeEmbed";

const TESTIMONIALS = [
  {
    id: 1,
    name: "RAY",
    videoId: "4qYuQw5i-98",
    testimonial:
      "Carter Injury Law provided excellent legal support during my car accident. They remained clear, communicative, and professional throughout. They promptly answered all my questions. David was aggressive and committed during negotiation, securing a much better settlement than expected. I highly recommend Carter Injury Law for their professionalism and strong advocacy.",
  },
  {
    id: 2,
    name: "CHRISTINA",
    videoId: "qrPQjdo6imo",
    testimonial:
      "After a frustrating two-year experience with a large law firm that showed minimal communication or progress, switching to Carter Injury Law made an immediate difference. David and his team were responsive, compassionate, and actually cared about my case. Within just a few months, they accomplished more than the previous firm had in years. I highly recommend Carter Injury Law for anyone seeking a dedicated and effective legal team.",
  },
  {
    id: 3,
    name: "Steve",
    videoId: "Sl56ZgiahTo",
    testimonial:
      "Choosing David Carter at Carter Injury Law was truly the best decision I made after my car accident. The situation became complicated because the other driver did not have proper insurance, but David guided me through everything with confidence and care. He explained each step clearly, fought hard against the insurance company, and came to trial completely prepared. His professionalism and attention to detail helped secure a strong settlement that covered all my medical bills and more.",
  },
  {
    id: 4,
    name: "Judith",
    videoId: "386GMyUyMIw",
    testimonial:
      "After being hit by a large RV, I was confused and did not know what to do next. English is not my first language, and I needed a patient and understanding attorney. David Carter at Carter Injury Law went above and beyond to help me. He explained everything clearly, prepared me for court, and made sure I always understood what was happening. Thanks to his dedication and expertise, we won a $400,000 settlement that covered all my medical expenses.",
  },
  {
    id: 5,
    name: "Amanda",
    videoId: "Jy5I0PhG5fU",
    testimonial:
      "Dealing with a rear-end collision was overwhelming until Carter Injury Law stepped in to help. David Carter and his team went above and beyond; explaining everything clearly, staying in constant communication, and making sure I felt supported the entire time. Their hard work resulted in a policy-limit settlement that fully covered my medical costs. It’s rare to find a Largo car accident attorney who combines skill, empathy, and results, but Carter Injury Law does exactly that. I’m truly grateful for everything they did to help me recover.",
  },
];

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

const TestimonialCardsSection = ({
  sectionClassName = "mt-6 md:mt-10 lg:mt-44",
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartRef = useRef(null);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (event) => setPrefersReducedMotion(event.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const isPaused =
    isHovered || isFocused || isUserPaused || prefersReducedMotion;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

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
    setIsUserPaused(true);
    if (deltaX > 0) handleNext();
    else handlePrev();
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setIsUserPaused(true);
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setIsUserPaused(true);
      handleNext();
    }
  };

  const firstCard = TESTIMONIALS[activeIndex];
  const secondCard = TESTIMONIALS[(activeIndex + 1) % total];

  return (
    <section
      className={`relative py-8 px-4 bg-cover bg-center bg-no-repeat ${sectionClassName}`}
      style={{
        backgroundImage: 'url("/assets/shared/success-stories-bg.webp")',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <SectionLayout>
        <div className="w-full md:w-[60%] me-auto mb-6 lg:mb-10">
          <h2 className="text-stone-950 font-semibold text-3xl md:text-5xl mb-1 lg:mb-3">
            Success Stories
          </h2>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client video success stories"
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartRef.current = null;
          }}
          className="relative max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] items-stretch">
            {[firstCard, secondCard].map((testimonial, slotIndex) => (
              <div
                key={testimonial.id}
                className={`bg-white shadow-xl rounded-lg flex flex-col w-full h-full overflow-hidden ${
                  slotIndex === 1 ? "hidden md:flex" : "flex"
                }`}
              >
                <div className="relative aspect-video flex-shrink-0 bg-black">
                  <LiteYouTubeEmbed
                    videoId={testimonial.videoId}
                    title={`Testimonial from ${testimonial.name}`}
                    onPlay={() => setIsUserPaused(true)}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {testimonial.name}
                  </h3>
                  <div className="flex mb-4">
                    <span className="sr-only">5 out of 5 stars</span>
                    <span aria-hidden="true" className="flex">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span key={index} className="text-yellow-600 text-xl">
                          ★
                        </span>
                      ))}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed flex-1">
                    {testimonial.testimonial}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-center mt-8 gap-1"
            role="group"
            aria-label="Select success story slide"
          >
            {TESTIMONIALS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`Show testimonial from ${item.name}`}
                  onClick={() => {
                    setActiveIndex(index);
                    setIsUserPaused(true);
                  }}
                  className="p-2 min-w-6 min-h-6 flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#CE2523]"
                >
                  <span
                    aria-hidden="true"
                    className={`block w-3 h-3 rounded-full transition-colors ${
                      isActive
                        ? "bg-[#CE2523]"
                        : "bg-[#1d4ed8] hover:bg-[#1e40af]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </SectionLayout>
    </section>
  );
};

export default TestimonialCardsSection;
