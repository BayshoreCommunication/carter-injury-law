import React from "react";

const testimonials = [
  {
    name: "Kira Butler",
    text: "David Carter was amazing for my personal injury needs. He came highly recommended from a friend that worked for another lawyer. He took care of all of my needs and made the process so easy. You definitely want to hire him.Thank you so much.",
  },
  {
    name: "Ben Hagan",
    text: "David Carter is the man. He's a great attorney who truly cares about his clients. He's the rare BI attorney who's in it for the right reasons. He gave the insurance company hell for us and he'll do it for you too.",
  },
  {
    name: "Jewelie Mester",
    text: "I had a great experience with this injury law firm after my car accident. Everything went smoothly and I'm very happy with how everything was handled. The team was professional, helpful and made the process less stressful. I truly appreciate their hard work, communication and support throughout the entire process. I would definitely recommend them to anyone who needs a personal injury attorney. This is also the second time I've used this Law Firm.",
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
