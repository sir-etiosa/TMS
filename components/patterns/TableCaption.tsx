interface TableCaptionProps {
  title: string;
  description?: string;
}

export function TableCaption({ title, description }: TableCaptionProps) {
  return (
    <>
      <p className="font-display text-sm font-semibold text-text">{title}</p>
      {description && (
        <p className="mt-1 text-xs text-text-muted">{description}</p>
      )}
    </>
  );
}
