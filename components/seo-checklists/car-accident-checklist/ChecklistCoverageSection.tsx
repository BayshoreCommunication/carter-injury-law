"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { checklistPhases } from "./carAccidentChecklistData";

export default function ChecklistCoverageSection() {
  const [checkedItems, setCheckedItems] = useState<Readonly<Record<string, boolean>>>({});

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-12 flex flex-col gap-3">
          <div className="h-1 w-14 rounded-full bg-primary" />
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-secondary tracking-tight">
            What the checklist covers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {checklistPhases.map((phase) => (
            <div
              key={phase.id}
              className="flex flex-col gap-4 border-t-[5px] border-secondary pt-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-secondary">
                  {phase.title}
                </h3>
                <span className="rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
                  {phase.stepNumber}
                </span>
              </div>

              <ul className="flex flex-col gap-3.5">
                {phase.items.map((item) => {
                  const key = `${phase.id}:${item}`;
                  const isChecked = Boolean(checkedItems[key]);
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleItem(key)}
                        className="group flex w-full items-start gap-3 text-left text-[15px] sm:text-base leading-relaxed text-gray-700 transition-colors hover:text-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 transition-colors ${
                            isChecked
                              ? "border-primary bg-primary text-white"
                              : "border-primary bg-white group-hover:bg-primary/10"
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span className={isChecked ? "line-through text-gray-400" : ""}>
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
