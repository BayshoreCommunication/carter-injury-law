import React from "react";

const testimonials = [
  {
    name: "Margo Crofoot-Brown",
    text: "David simplified the entire legal process for my husband and me. He explained every option thoroughly. His responsive, knowledgeable team answered our questions and supported us throughout our claim.",
  },
  {
    name: "Kristin Rink Ketler",
    text: "Carter Injury Law genuinely treats clients like family. The team showed deep legal knowledge, patience and constant availability whenever I needed help.",
  },
  {
    name: "Breanna Bye",
    text: "David is an attentive, reliable attorney who goes above and beyond for his clients. I strongly recommend his firm after receiving his attentive support firsthand.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            What Our Tampa Accident Clients Say About Their Experience With Our
            Firm
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="bg-[#faf9f6] rounded-[20px] p-7 border border-gray-100 shadow-sm flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="text-[#B45309] text-xl tracking-widest"
                >
                  <span aria-hidden="true">★★★★★</span>
                </div>
                <p className="text-gray-700 text-sm sm:text-[15px] leading-relaxed font-medium">
                  {item.text}
                </p>
              </div>
              <p className="text-secondary font-extrabold text-base border-t border-gray-200/80 pt-4">
                —{item.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
