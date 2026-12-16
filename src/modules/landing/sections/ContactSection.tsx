import { FunctionComponent } from "react";
import config from "@/constant/config";
import { PROFILE } from "@/constant/utils";

const ContactSection: FunctionComponent = () => {
  const email = config.CONTACT_EMAIL || PROFILE.email;

  if (!email) return null;

  return (
    <section className="max-w-2xl mx-auto mb-24 px-4 text-center" id="contact">
      <h1 className="text-5xl font-bold">
        Let's <span className="font-serif italic">talk</span>
      </h1>
      <p className="mt-5 opacity-60">
        Have a project or an idea? Reach out, I'd love to hear it.
      </p>

      <a
        href={`mailto:${email}`}
        className="btn btn-neutral mt-10 rounded-full px-8"
      >
        {email}
      </a>
    </section>
  );
};

export default ContactSection;
