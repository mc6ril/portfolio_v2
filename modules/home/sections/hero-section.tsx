import { heroProofPoints, profile } from "@/domains/portfolio/content/profile";
import { ActionLink } from "@/shared/ui/action-link";
import { ProofGrid } from "@/shared/ui/proof-grid";

export const HeroSection = () => {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-sm font-bold text-teal-800">{profile.currentRole}</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-neutral-950 sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-2xl font-black tracking-tight text-neutral-950">
            {profile.headline}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionLink href="#projects">View my work</ActionLink>
            <ActionLink href={profile.cvHref} variant="secondary" download>
              Download CV
            </ActionLink>
          </div>

          <div className="mt-8">
            <ProofGrid items={heroProofPoints} />
          </div>
        </div>
      </div>
    </section>
  );
};
