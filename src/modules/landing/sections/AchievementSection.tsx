import { FunctionComponent } from "react";
import { ACHIEVEMENTS } from "@/constant/utils";

const getResult = (title: string) => {
  if (/1st place/i.test(title)) return "1st Place";
  if (/finalis/i.test(title)) return "Finalist";
  if (/funded/i.test(title)) return "Funded";
  if (/intern/i.test(title)) return "Internship";
  if (/participant/i.test(title)) return "Participant";
  return null;
};

const years = [...new Set(ACHIEVEMENTS.map((a) => a.year))].sort(
  (a, b) => b - a,
);

const AchievementSection: FunctionComponent = () => (
  <>
    <section className="max-w-2xl mx-auto mb-20 px-4" id="achievement">
      <div className="mx-auto mb-10 text-center">
        <h1 className="text-5xl font-bold">
          Achieve<span className="font-serif italic ">ment</span>
        </h1>
      </div>

      <div className="space-y-10">
        {years.map((year) => (
          <div key={year}>
            <h2 className="font-mono italic text-4xl font-light tracking-tight opacity-40">
              {year}
            </h2>

            <ul className="mt-3 divide-y divide-base-content/10 border-t border-base-content/10">
              {ACHIEVEMENTS.filter((a) => a.year === year).map((a) => {
                const result = getResult(a.title);
                const winner = result === "1st Place";
                const description = a.description.replace(/\s+/g, " ").trim();

                return (
                  <li key={a.title} className="py-5">
                    {result && (
                      <p
                        className={`mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] ${
                          winner ? "" : "opacity-50"
                        }`}
                      >
                        {winner && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M5 2a1 1 0 00-1 1v1H2.5a.5.5 0 00-.5.5C2 8 3.5 9.5 5.2 9.9A5 5 0 009 12.9V15H7a1 1 0 000 2h6a1 1 0 000-2h-2v-2.1a5 5 0 003.8-3C16.5 9.5 18 8 18 4.5a.5.5 0 00-.5-.5H16V3a1 1 0 00-1-1H5zm-1.9 3H4v2.9C3.4 7.3 3.1 6.3 3.1 5zM16 7.9V5h.9c0 1.3-.3 2.3-.9 2.9z" />
                          </svg>
                        )}
                        {result}
                      </p>
                    )}
                    <h3
                      className={`font-semibold leading-snug tracking-tight ${
                        winner ? "text-2xl" : "text-xl"
                      }`}
                    >
                      {a.title.trim()}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed opacity-60">
                      {description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default AchievementSection;
