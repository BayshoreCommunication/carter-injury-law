import React from "react";
import { MapPin } from "lucide-react";

const TAMPA_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4335.809177193109!2d-82.47045932387964!3d27.972312213754044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c3b1208be12d%3A0x4cce7467aad41864!2sCarter%20Injury%20Law!5e1!3m2!1sen!2sbd!4v1784709237604!5m2!1sen!2sbd";

const TampaOfficeSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-12 md:py-16 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary leading-[1.15] tracking-tight">
            Carter Injury Law Tampa Office
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-6">
          <div className="rounded-[20px] overflow-hidden border border-gray-100 shadow-sm w-full h-[360px] sm:h-[420px] lg:h-auto lg:min-h-[420px]">
            <iframe
              title="Carter Injury Law Tampa Office Location"
              src={TAMPA_MAP_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "360px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 sm:p-8 flex flex-col justify-center gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin
                  className="w-5 h-5 text-primary"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1.5 text-secondary text-sm sm:text-base">
                <p className="font-extrabold text-lg">Carter Injury Law, PA</p>
                <p className="font-medium text-gray-700">
                  3114 N. Boulevard, Tampa, FL 33603,
                </p>
                <p className="font-semibold text-secondary">
                  Phone: (813) 922-0228
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-gray-100" />

            <div className="space-y-2.5 text-sm sm:text-base text-gray-700 font-medium">
              <p>
                Largo Satellite Office (By Appointment): 801 W. Bay Drive, Suite
                229, Largo, FL 33770, Phone: (727) 955-1922
              </p>
              <p className="font-semibold text-secondary">Availability: 24/7</p>
              <p className="font-semibold text-secondary">
                Initial Consultation: Free
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TampaOfficeSection;
