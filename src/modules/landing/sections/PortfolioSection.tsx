import { FunctionComponent, useState } from "react";
import { PORTOFOLIOS, Portfolio } from "@/constant/utils";
import BottomSheet from "@/components/reusable/BottomSheet";

/** Collapsed: 3 cards on mobile, 6 from md up. */
const visibility = (index: number, expanded: boolean) => {
  if (expanded || index < 3) return "";
  return index < 6 ? "hidden md:flex" : "hidden";
};

const PortfolioSection: FunctionComponent = () => {
  const [selected, setSelected] = useState<Portfolio | null>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const show = (portfolio: Portfolio) => {
    setSelected(portfolio);
    setOpen(true);
  };

  return (
    <>
      <section className="max-w-7xl mx-auto pb-32" id="portfolio">
        <div className="mx-auto mb-20 text-center">
          <h1 className="text-5xl font-bold">
            <span className="text-3xl  font-serif ">My</span> Portfolio
          </h1>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 lg:mx-auto justify-center lg:gap-10 gap-5 px-4">
          {PORTOFOLIOS.map((portfolio, index) => (
            <div
              key={index}
              role="button"
              tabIndex={0}
              onClick={() => show(portfolio)}
              onKeyDown={(e) => e.key === "Enter" && show(portfolio)}
              className={`${visibility(index, expanded)} card card-compact mx-auto w-full max-w-md bg-base-100 shadow-xl lift overflow-hidden cursor-pointer`}
            >
              {portfolio.image ? (
                <figure>
                  <img
                    src={portfolio.image}
                    className="w-full aspect-video object-cover"
                    alt={portfolio.title}
                  />
                </figure>
              ) : (
                <figure className="w-full aspect-video bg-gradient-to-br from-primary/20 to-secondary/20">
                  <span className="px-6 text-center text-2xl font-bold">
                    {portfolio.title}
                  </span>
                </figure>
              )}
              <div className="card-body">
                <h2 className="card-title">{portfolio.title}</h2>
                <p className="lg:text-sm text-xs line-clamp-2">
                  {portfolio.description}
                </p>
                <div className="card-actions justify-start mt-3">
                  {/* File */}
                  <div className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-folder-fill"
                      viewBox="0 0 16 16"
                    >
                      <path d="M9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.825a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31L.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3m-8.322.12q.322-.119.684-.12h5.396l-.707-.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981z" />
                    </svg>
                    <small className="px-2 my-auto">{portfolio.type}</small>
                  </div>

                  {/* Stack */}
                  <div className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-code-slash"
                      viewBox="0 0 16 16"
                    >
                      <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
                    </svg>
                    <small className="px-2 my-auto">{portfolio.stack}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {PORTOFOLIOS.length > 3 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full border border-base-content/30 px-8 text-sm transition-colors duration-500 hover:text-base-100 focus-visible:text-base-100"
            >
              <span
                aria-hidden
                className="absolute left-1/2 top-full aspect-square w-[150%] -translate-x-1/2 rounded-full bg-base-content transition-transform duration-500 ease-out group-hover:-translate-y-[70%] group-focus-visible:-translate-y-[70%]"
              />
              <span className="relative whitespace-nowrap">
                {expanded
                  ? "Show less"
                  : `Show more (${PORTOFOLIOS.length - 3})`}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                className={`relative transition-transform duration-500 ${expanded ? "rotate-180" : ""}`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        )}
      </section>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title={selected?.title}
      >
        {selected && (
          <div>
            <div className="p-5 pb-10 space-y-5">
              <h2 className="text-lg font-bold">{selected.title}</h2>
              <p className="text-sm leading-relaxed opacity-80">
                {selected.description}
              </p>
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider opacity-50">
                  Type
                </p>
                <span className="badge badge-outline">{selected.type}</span>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider opacity-50">
                  Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.stack.split(",").map((tech) => (
                    <span key={tech} className="badge badge-neutral">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>
    </>
  );
};

export default PortfolioSection;
