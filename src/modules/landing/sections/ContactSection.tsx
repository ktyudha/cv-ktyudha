import { FunctionComponent } from "react";
import config from "@/constant/config";
import { PROFILE } from "@/constant/utils";

const WA_MESSAGE = "Hi Yudha, I saw your portfolio and would like to talk.";

const ContactSection: FunctionComponent = () => {
  const CONTACT_EMAIL = config.CONTACT_EMAIL || PROFILE.email;
  const CONTACT_WHATSAPP = config.CONTACT_WHATSAPP || PROFILE.whatsapp;

  if (!CONTACT_EMAIL && !CONTACT_WHATSAPP) return null;

  return (
    <section className="max-w-2xl mx-auto mb-24 px-4 text-center" id="contact">
      <h1 className="text-5xl font-bold">
        Let's <span className="font-serif italic">talk</span>
      </h1>
      <p className="mt-5 opacity-60">
        Have a project or an idea? Reach out, I'd love to hear it.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {CONTACT_WHATSAPP && (
          <a
            href={`https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(WA_MESSAGE)}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-neutral rounded-full px-8"
          >
            WhatsApp
          </a>
        )}
        {CONTACT_EMAIL && (
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="btn btn-outline rounded-full px-8"
          >
            {CONTACT_EMAIL}
          </a>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
