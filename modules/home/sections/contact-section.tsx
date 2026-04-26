import { contactLinks, profile } from "@/domains/portfolio/content/profile";
import { ActionLink } from "@/shared/ui/action-link";
import { SectionHeading } from "@/shared/ui/section-heading";

export const ContactSection = () => {
  return (
    <section id="contact" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
          <SectionHeading
            title="Contact"
            description={`${profile.location} - ${profile.email}`}
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {contactLinks.map((link) => (
              <ActionLink
                key={link.href}
                href={link.href}
                variant={link.label === "Email" ? "primary" : "secondary"}
                download={link.href.endsWith(".pdf")}
              >
                {link.label}
              </ActionLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
