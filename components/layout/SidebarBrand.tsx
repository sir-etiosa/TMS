export function SidebarBrand() {
  return (
    <div className="flex items-center gap-2.5 px-1.5 pb-4 pt-1">
      <div className="h-7 w-7 rounded-md bg-gradient-to-br from-accent to-accent-2" />
      <div>
        <p className="font-display text-sm font-semibold text-ink-text">
          Jet Soft Pay
        </p>
        <p className="text-[11px] text-ink-text-dim">Terminal Management</p>
      </div>
    </div>
  );
}
