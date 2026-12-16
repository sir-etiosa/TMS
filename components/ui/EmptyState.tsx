interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
      <p className="font-display text-base font-semibold text-text">
        {title}
      </p>
      <p className="mt-1 max-w-sm text-sm text-text-muted">{description}</p>
    </div>
  );
}
