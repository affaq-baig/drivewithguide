export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 rounded-full border-4 border-brand-100 border-t-brand-500 animate-spin" />
        <p className="text-body text-ink-muted">Loading...</p>
      </div>
    </div>
  );
}
