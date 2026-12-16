import { FunctionComponent } from "react";
import { SKILLS, SKILL_ICONS } from "@/constant/utils";

const SkillsSection: FunctionComponent = () => (
  <>
    <section className="max-w-2xl mx-auto mb-32 px-4" id="skills">
      <div className="mx-auto mb-16 text-center">
        <h1 className="text-5xl font-bold">Skills</h1>
      </div>

      <div className="divide-y divide-base-content/10 border-y border-base-content/10">
        {SKILLS.map((group) => (
          <div key={group.title} className="py-8 sm:flex sm:gap-8">
            <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] opacity-50 sm:mb-0 sm:w-40 sm:shrink-0 sm:pt-1.5">
              {group.title}
            </h2>

            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-full bg-base-200 px-3 py-1.5 text-sm"
                >
                  {SKILL_ICONS[item] && (
                    <img
                      src={SKILL_ICONS[item]}
                      alt=""
                      loading="lazy"
                      onError={(e) => e.currentTarget.remove()}
                      className="h-4 w-4 shrink-0 rounded-sm bg-white p-px"
                    />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default SkillsSection;
