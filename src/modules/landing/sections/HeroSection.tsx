import { FunctionComponent, useEffect, useState } from "react";
import BottomSheet from "@/components/reusable/BottomSheet";
import { PROFILE } from "@/constant/utils";

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 18,
  height: 18,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const CONTACTS = [
  {
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: PROFILE.phone,
    href: `https://wa.me/${PROFILE.whatsapp}`,
    icon: (
      <svg {...iconProps}>
        <path d="M21 12a9 9 0 01-13.4 7.8L3 21l1.3-4.4A9 9 0 1121 12z" />
      </svg>
    ),
  },
  {
    label: "More of my work",
    value: "linktr.ee/ktyudha",
    href: PROFILE.linktree,
    icon: (
      <svg {...iconProps}>
        <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />
      </svg>
    ),
  },
];

const ROLES = ["Full Stack Developer", "Network Engineer"];

const useTypewriter = (words: string[]) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const done = !deleting && text === word;
    const empty = deleting && text === "";

    const delay = done ? 1400 : deleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(
          deleting
            ? word.slice(0, text.length - 1)
            : word.slice(0, text.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
};

const HeroSection: FunctionComponent = () => {
  const role = useTypewriter(ROLES);
  const [open, setOpen] = useState(false);

  return (
    <section className="hero min-h-screen relative overflow-hidden" id="home">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-content mx-auto text-left relative">
        <div className="max-w-md md:max-w-2xl">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-label="About me"
            className="group relative mb-5 block w-20 rise"
          >
            <img
              src="/assets/images/profile/icon_yudha.png"
              className="relative w-20 rounded-3xl bg-base-content/5 p-2 ring-1 ring-base-content/10 transition duration-300 group-hover:-translate-y-1 group-hover:bg-base-content/10 group-active:scale-95"
              alt=""
            />
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-base-content text-base-100 shadow transition-transform duration-500 group-hover:rotate-90">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
              </svg>
            </span>
          </button>
          <h1
            className="text-6xl md:text-8xl font-bold leading-none rise"
            style={{ animationDelay: "0.15s" }}
          >
            Hello,
            <br /> I'm Yudha
          </h1>
          <div
            className="mt-8 h-px w-24 bg-current opacity-40 rise"
            style={{ animationDelay: "0.3s" }}
          />
          <p
            className="pt-6 text-sm md:text-xl opacity-80 rise"
            style={{ animationDelay: "0.4s" }}
          >
            {role}
            <span className="caret" />
          </p>
        </div>
      </div>
      <a
        href="#experience"
        aria-label="Scroll down to Experiences"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-70 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="scroll-track">
          <span className="scroll-dot" />
        </span>
      </a>
      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title={PROFILE.name}
      >
        <div className="p-5 pb-10 space-y-8">
          <div>
            <h2 className="text-lg font-bold leading-snug">{PROFILE.name}</h2>
            <p className="text-sm opacity-60">{PROFILE.location}</p>
          </div>

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.18em] opacity-50">
              Education
            </p>
            <h3 className="font-semibold leading-snug">{PROFILE.school}</h3>
            <p className="text-sm opacity-60">{PROFILE.major}</p>

            <ol className="mt-6 grid grid-cols-2 gap-4">
              {PROFILE.education.map((e) => {
                const current = !e.to;
                return (
                  <li
                    key={e.short}
                    className={`relative pt-5 border-t-2 ${
                      current
                        ? "border-dashed border-base-content/30"
                        : "border-base-content"
                    }`}
                  >
                    <span
                      className={`absolute -top-[6px] left-0 h-2.5 w-2.5 rounded-full ${
                        current ? "animate-pulse bg-success" : "bg-base-content"
                      }`}
                    />
                    <p className="text-5xl font-bold leading-none tracking-tight">
                      {e.short}
                    </p>
                    <p className="mt-3 text-sm font-medium">{e.level}</p>
                    <p className="text-xs opacity-60">
                      {e.from} – {e.to ?? "Now"}
                    </p>
                    {current ? (
                      <div className="mt-3">
                        <p className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="opacity-70">
                            {e.status ?? "In progress"}
                          </span>
                          {e.progress != null && (
                            <span className="text-xs opacity-60">
                              {e.progress}%
                            </span>
                          )}
                        </p>
                        {e.progress != null && (
                          <div className="h-1.5 overflow-hidden rounded-full bg-base-content/10">
                            <div
                              className="h-full rounded-full bg-success"
                              style={{ width: `${e.progress}%` }}
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      e.gpa && (
                        <div className="mt-3 space-y-1.5">
                          <p className="text-sm">
                            <span className="opacity-60">GPA </span>
                            <span className="text-lg font-bold">{e.gpa}</span>
                            <span className="opacity-50"> / 4.0</span>
                          </p>
                          {e.honors && (
                            <span className="badge badge-neutral badge-sm">
                              {e.honors}
                            </span>
                          )}
                        </div>
                      )
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.18em] opacity-50">
              Contact
            </p>
            <ul className="space-y-2">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl bg-base-200 p-3 transition-colors hover:bg-base-300"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-base-100">
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs opacity-50">
                        {c.label}
                      </span>
                      <span className="block truncate text-sm font-medium">
                        {c.value}
                      </span>
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="shrink-0 opacity-40 transition-transform group-hover:translate-x-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BottomSheet>
    </section>
  );
};

export default HeroSection;
