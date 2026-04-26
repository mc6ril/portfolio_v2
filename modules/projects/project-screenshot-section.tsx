import Image from "next/image";
import type { ProjectScreenshot } from "@/domains/portfolio/core/portfolio.types";
import { cn } from "@/shared/ui/class-names";

type ProjectScreenshotSectionProps = {
  screenshots: ProjectScreenshot[];
};

const frameClassByOrientation = {
  landscape: "aspect-[16/10]",
  portrait: "aspect-[3/4]",
  square: "aspect-[3/4]",
};

export const ProjectScreenshotSection = ({
  screenshots,
}: ProjectScreenshotSectionProps) => {
  if (screenshots.length === 0) {
    return null;
  }

  const isLandscapeGallery = screenshots.every(
    (screenshot) => screenshot.orientation === "landscape",
  );

  return (
    <section
      className={cn(
        "grid items-start gap-5",
        isLandscapeGallery
          ? "grid-cols-1 lg:grid-cols-3"
          : "mx-auto w-full max-w-4xl grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
      )}
    >
      {screenshots.map((screenshot) => (
        <figure
          key={screenshot.src}
          className="self-start overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm"
        >
          <a
            href={screenshot.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open screenshot: ${screenshot.caption}`}
            className={cn(
              "relative block overflow-hidden bg-neutral-100 transition focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2",
              frameClassByOrientation[screenshot.orientation],
            )}
          >
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              sizes={
                isLandscapeGallery
                  ? "(max-width: 1280px) 100vw, 1152px"
                  : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 220px"
              }
              loading="eager"
              className="object-cover"
            />
          </a>
          <figcaption className="flex min-h-14 items-center border-t border-neutral-200 px-3 py-2 text-sm font-semibold leading-5 text-neutral-600">
            {screenshot.caption}
          </figcaption>
        </figure>
      ))}
    </section>
  );
};
