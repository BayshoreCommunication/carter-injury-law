import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const practiceCases = [
  { label: "Auto and Car Accidents" },
  { label: "Motorcycle Accidents" },
  { label: "Semi-Truck and Trucking Accidents" },
  {
    label: "Delivery Truck Accidents",
    href: "/best-truck-accident-lawyer-north-tampa",
  },
  {
    label: "Bicycle Accidents",
    href: "/bicycle-accident-lawyer-tampa-fl",
  },
  { label: "Pedestrian Accidents" },
  { label: "Uber and Lyft Accidents" },
  {
    label: "Golf Cart Accidents",
    href: "/golf-cart-accident-lawyer-tampa",
  },
  { label: "Bus Accidents" },
  { label: "Rollover Accidents" },
  { label: "Rideshare Accidents" },
  { label: "RV Accidents" },
  { label: "Scooter Accidents" },
  { label: "Airline and Aviation Injuries" },
  { label: "Boat Accidents" },
  { label: "Jet Ski Accidents" },
  { label: "DUI-Related Injuries" },
  { label: "Slip and Fall Accidents" },
  { label: "Trip and Fall Accidents" },
  { label: "Premises Liability" },
  { label: "Negligent Security" },
  { label: "Dog Bite Injuries" },
  { label: "Burn Injuries" },
  { label: "Workplace Injuries and Workers' Compensation" },
  { label: "General Negligence" },
  { label: "Nursing Home Abuse and Neglect" },
  { label: "Medical Malpractice" },
  { label: "Surgical Errors" },
  { label: "Medication Errors" },
  { label: "Birth Injuries" },
  { label: "Delayed Diagnosis" },
  { label: "Misdiagnosis" },
  { label: "Failure to Diagnose" },
  { label: "Failure to Treat" },
  { label: "Anesthesia Errors" },
  { label: "Product Liability" },
  { label: "Manufacturing Defects" },
  { label: "Design Defects" },
  { label: "Marketing Defects and Failure to Warn" },
  { label: "Defective Medical Devices" },
  { label: "Defective Household Goods and Appliances" },
  { label: "Catastrophic Injuries" },
  { label: "Disability-Related Claims" },
  { label: "Wrongful Death" },
  { label: "Car Accident Wrongful Death" },
  { label: "Premises Liability Wrongful Death" },
  { label: "Nursing Home Wrongful Death" },
  { label: "Medical Malpractice Wrongful Death" },
  { label: "Product Liability Wrongful Death" },
];

const CasesWeHandleSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Cases Carter Injury Law Handles Across Largo, Florida
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-5" />
          <h3 className="text-xl sm:text-2xl font-extrabold text-primary">
            Personal Injury
          </h3>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 bg-[#faf9f6] rounded-[24px] p-6 sm:p-8 md:p-10 border border-gray-100">
          {practiceCases.map((item) => (
            <li
              key={item.label}
              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-secondary font-medium py-1"
            >
              <CheckCircle2
                className="w-4 h-4 text-primary shrink-0 mt-1"
                aria-hidden="true"
              />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-primary font-semibold underline hover:text-secondary transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CasesWeHandleSection;
