import React from "react";
import { Quote } from "lucide-react";

const reviews = [
  {
    name: "Breanna Bye",
    quote:
      "David is an extremely attentive and reliable attorney and does the most for his clients. I'd highly recommend it.",
  },
  {
    name: "Maritere Carreras",
    quote:
      "Carter Injury Law's attention to detail and commitment to achieving the best possible outcome is exceptional. You can tell they genuinely fight for their clients and take pride in delivering results. Looking for a Tampa law firm that treats you like family and works tirelessly on your behalf? Carter Injury Law is the one. I highly recommend them to anyone needing a dedicated and trustworthy injury attorney.",
  },
  {
    name: "Kathie Ann Wild",
    quote:
      "David and his team work hard to get the best result for their clients. They are not afraid to go to court to fight for their clients versus just settling. Highly recommend Carter Injury Law.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            What Our Tampa Injury Clients Say About Their Experience With Our
            Firm
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item) => (
            <div
              key={item.name}
              className="bg-gray-50/80 p-8 rounded-[24px] border border-gray-100 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all duration-300 relative"
            >
              <div>
                <div className="mb-4 text-amber-600 text-xl tracking-wider">
                  <span className="sr-only">5 out of 5 stars</span>
                  <span aria-hidden="true">★★★★★</span>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed font-medium italic mb-6">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200/60 flex items-center justify-between">
                <span className="font-extrabold text-secondary text-base">
                  —{item.name}
                </span>
                <Quote className="w-6 h-6 text-gray-300" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
