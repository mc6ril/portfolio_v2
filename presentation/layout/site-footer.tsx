import { profile } from "@/domains/portfolio/content/profile";

export const SiteFooter = () => {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-semibold text-neutral-950">{profile.name}</p>
        <p>React Native, connected devices, and production apps.</p>
      </div>
    </footer>
  );
};
