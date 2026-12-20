import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaInstagram } from "react-icons/fa";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#1E2538]">
      <div className="container py-12">
        <div className="flex flex-col gap-6 lg:gap-9">
          <Image
            src="/assets/homepage/footer-logo.webp"
            alt="Carter Injury Law Footer Logo"
            width={800}
            height={90}
            sizes="(max-width: 768px) 90vw, 800px"
            className="mx-auto w-full max-w-[800px] h-auto"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8 h-full">
            <div className="flex flex-col gap-2 lg:gap-4 p-6 lg:p-10 rounded-2xl bg-[#4B5160]">
              <h2 className="pb-1 lg:pb-3 mb-1 lg:mb-3 border-b border-white uppercase font-semibold text-xl lg:text-2xl text-white">
                CONTACT 24/7
              </h2>
              <Link
                href="tel:+18139220228"
                className="text-base lg:text-lg font-medium text-white hover:underline hover:text-gray-200 duration-300"
              >
                (813) 922-0228
              </Link>
              <Link
                href="tel:+17279551922"
                className="text-base lg:text-lg font-medium text-white hover:underline hover:text-gray-200 duration-300"
              >
                (727) 955-1922
              </Link>
              <Link
                href="/contact"
                className="text-base lg:text-lg font-medium text-white hover:underline hover:text-gray-200 duration-300"
              >
                MESSAGE US
              </Link>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                3114 N. BOULEVARD TAMPA, FL 33603
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                801 W. Bay Dr., Suite 229, Largo, FL 33770 <br /> (Satellite
                Office - By Appointment)
              </p>
            </div>
            <div className="flex flex-col gap-2 lg:gap-4 p-6 lg:p-10 rounded-2xl bg-[#4B5160]">
              <h2 className="pb-1 lg:pb-3 mb-1 lg:mb-3 border-b border-white uppercase font-semibold text-xl lg:text-2xl text-white">
                BROWSE
              </h2>

              <Link
                href="/about-our-firm"
                className="text-base lg:text-lg font-medium text-white hover:underline hover:text-gray-200 duration-300"
              >
                ABOUT THE FIRM
              </Link>
              <Link
                href="/testimonials"
                className="text-base lg:text-lg font-medium text-white hover:underline hover:text-gray-200 duration-300"
              >
                REVIEWS
              </Link>
              <Link
                href="/contact"
                className="text-base lg:text-lg font-medium text-white hover:underline hover:text-gray-200 duration-300"
              >
                DO YOU HAVE A CASE?
              </Link>
              <p className="text-base lg:text-lg font-medium text-white">
                EMPLOYMENT
              </p>
            </div>
            <div className="flex flex-col gap-2 lg:gap-4 p-6 lg:p-10 rounded-2xl bg-[#4B5160]">
              <h2 className="pb-1 lg:pb-3 mb-1 lg:mb-3 border-b border-white uppercase font-semibold text-xl lg:text-2xl text-white">
                AREAS OF PRACTICE
              </h2>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Auto Accidents
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Premises Liability
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                General Negligence
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Wrongful Death
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Medical Malpractice
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Nursing Home Abuse
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Workers’ Compensation
              </p>
              <p className="text-base lg:text-lg font-medium text-white uppercase">
                Product Liability
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 lg:gap-4 p-6 lg:p-10 rounded-2xl bg-[#4B5160]">
            <h2 className="pb-1 lg:pb-3 mb-1 lg:mb-3 border-b border-white uppercase font-semibold text-xl lg:text-2xl text-white">
              Legal Notice
            </h2>
            <p className="font-medium text-sm text-white">
              The hiring of a lawyer is an important decision that should not be
              based solely on advertisements. Before you decide, ask us to send
              you free written information about our qualifications and
              experience. This web site is designed for general information
              only. The Information presented on this site should not be
              construed to be legal advice nor the formation of a lawyer/client
              relationship.
            </p>
            <p className="font-medium text-sm text-white">
              These Sites are not intended to be a source for legal advice, and
              thus you should not rely on any information provided on the Sites
              as such. You should not consider the information provided on the
              Sites to be an invitation for an attorney-client relationship, and
              should always seek the advice of competent counsel. The materials
              on the Sites have been prepared by Carter Injury Law, PA for
              general informational purposes only, may not reflect current legal
              developments, and do not constitute legal advice. The Materials
              offered on the Sites or other linked sites and receipt thereof is
              not intended to create, nor does or will it create, a
              lawyer-client relationship with Carter Injury Law, PA. Any
              opinions expressed through the Materials on the Sites are the
              opinions of the particular author and may not reflect the opinions
              of Carter Injury Law, PA or any individual attorney. Although we
              strive to keep the Materials on the Sites relevant and useful,
              laws are often changing, and we cannot guarantee that all of the
              Materials are complete, accurate or current. Carter Injury Law, PA
              expressly disclaim all responsibility and liability for any
              actions taken or not taken on the basis of any of the content on
              the Sites. Some photos on the Sites are of models and not of
              clients or firm personnel and may be simulations of actual scenes.
            </p>
            <p className="font-medium text-sm text-white">
              Any testimonials or endorsements contained on the Sites do not
              constitute a guarantee, warranty or prediction regarding the
              outcome of your legal matter. Prior results do not guarantee or
              predict a similar outcome. Every case is different and must be
              judged on its own merits. Results depend upon a variety of factors
              unique to each representation.
            </p>
          </div>
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-2 lg:gap-4">
            <p className="flex flex-wrap gap-3 text-white justify-center lg:justify-start text-sm 2xl:text-lg">
              <span>
                <span>© {new Date().getFullYear()}</span> CarterInjuryLaw.com
              </span>
              <span aria-hidden="true">|</span>
              <span>All Rights Reserved</span>
            </p>
            <div className="flex flex-wrap gap-3 text-white justify-center items-center lg:justify-start text-sm 2xl:text-lg">
              <Link
                href="/disclaimers-and-terms-of-use"
                className="hover:underline hover:text-gray-200 duration-300"
              >
                Disclaimer
              </Link>
              <span aria-hidden="true">|</span>
              <Link
                href="/privacy-policy"
                className="hover:underline hover:text-gray-200 duration-300"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true">|</span>
              <Link
                href="/terms-of-service"
                className="hover:underline hover:text-gray-200 duration-300"
              >
                Terms Of Service
              </Link>
              <span aria-hidden="true">|</span>
              <Link
                href="/cookie-policy"
                className="hover:underline hover:text-gray-200 duration-300"
              >
                Cookie Policy
              </Link>
            </div>
            <div className="text-white flex gap-2 mt-4 md:mt-0">
              <a
                href="https://www.facebook.com/CarterInjuryLaw/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Carter Injury Law on Facebook"
                className="inline-block p-2 rounded bg-[#CE2523] hover:bg-white hover:text-[#CE2523] duration-300"
              >
                <FaFacebookF aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/company/carter-injury-law/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Carter Injury Law on LinkedIn"
                className="inline-block p-2 rounded bg-[#CE2523] hover:bg-white hover:text-[#CE2523] duration-300"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a
                href="https://x.com/CarterInjuryLaw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Carter Injury Law on X"
                className="inline-block p-2 rounded bg-[#CE2523] hover:bg-white hover:text-[#CE2523] duration-300"
              >
                <FaTwitter aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/carterinjurylaw/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Carter Injury Law on Instagram"
                className="inline-block p-2 rounded bg-[#CE2523] hover:bg-white hover:text-[#CE2523] duration-300"
              >
                <FaInstagram aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/@CarterInjuryLaw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Carter Injury Law on YouTube"
                className="inline-block p-2 rounded bg-[#CE2523] hover:bg-white hover:text-[#CE2523] duration-300"
              >
                <FaYoutube aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
