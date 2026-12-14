import React from "react";
import { Clock, Scale, ShieldAlert } from "lucide-react";
import { floridaRules } from "./carAccidentChecklistData";

const ruleIcons = [ShieldAlert, Scale, Clock] as const;

export default function FloridaRulesSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-12 flex flex-col gap-3">
          <div className="h-1 w-14 rounded-full bg-primary" />
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-secondary tracking-tight">
            Florida rules to know
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {floridaRules.map((rule, index) => {
            const Icon = ruleIcons[index % ruleIcons.length];
            return (
              <div
                key={rule.title}
                className="flex flex-col gap-3 rounded-xl border border-gray-200 border-t-4 border-t-secondary bg-gray-50/70 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-secondary">
                  {rule.title}
                </h3>
                <p className="text-base leading-relaxed text-gray-600">
                  {rule.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
