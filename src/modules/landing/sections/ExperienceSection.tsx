import { FunctionComponent } from "react";
import { EXPERIENCES } from "@/constant/utils";

const ExperienceSection: FunctionComponent = () => (
  <>
    <section className="max-w-2xl mx-auto mb-20 px-4" id="experience">
      <div className="mx-auto mb-10 text-center">
        <h1 className="text-5xl font-bold">Experiences</h1>
      </div>

      <ul className="divide-y divide-base-content/10 border-y border-base-content/10">
        {EXPERIENCES.map((experience) => (
          <li key={experience.company} className="py-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 className="text-xl font-semibold leading-snug tracking-tight">
                {experience.company}
              </h2>
              {experience.mode && (
                <span className="badge badge-outline badge-sm opacity-70">
                  {experience.mode}
                </span>
              )}
            </div>

            <ul className="mt-3 space-y-2">
              {[...experience.position].reverse().map((pos) => {
                const current = pos.date.includes("Present");

                return (
                  <li
                    key={pos.job + pos.date}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="flex items-center gap-2 text-[15px] opacity-80">
                      {current && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                      )}
                      {pos.job}
                    </span>
                    <span className="text-sm opacity-50 sm:shrink-0">
                      {pos.date}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default ExperienceSection;
