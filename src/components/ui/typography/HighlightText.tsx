type HighlightTextPropsType = {
  text: string;
  query?: string;
};

/** `text`, with every match of `query` (case-insensitive) marked. */
export const HighlightText = ({ text, query }: HighlightTextPropsType) => {
  const trimmed = query?.trim() ?? "";
  if (trimmed === "") return text;

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const segments = text.split(new RegExp(`(${escaped})`, "gi"));

  return segments.map((segment, index) =>
    segment.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={index} className="bg-warning-200 dark:bg-warning-800 rounded px-0">
        {segment}
      </mark>
    ) : (
      segment
    ),
  );
};
