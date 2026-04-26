type TagListProps = {
  items: string[];
};

export const TagList = ({ items }: TagListProps) => {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-bold text-neutral-700"
        >
          {item}
        </li>
      ))}
    </ul>
  );
};
