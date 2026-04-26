type ProjectDiscussionSectionProps = {
  topics: string[];
};

export const ProjectDiscussionSection = ({
  topics,
}: ProjectDiscussionSectionProps) => {
  if (topics.length === 0) {
    return null;
  }

  return (
    <section className="rounded-lg border border-neutral-200 bg-neutral-50 p-5">
      <h2 className="text-2xl font-black tracking-tight text-neutral-950">
        Discussion points
      </h2>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {topics.map((topic) => (
          <li
            key={topic}
            className="rounded-md border border-neutral-200 bg-white p-4 text-sm font-semibold leading-6 text-neutral-800"
          >
            {topic}
          </li>
        ))}
      </ul>
    </section>
  );
};
