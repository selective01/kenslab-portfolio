// Shown for a moment while a case study that wasn't prerendered loads.
export default function Loading() {
  return (
    <main className="flex-1 bg-paper" aria-busy="true" aria-label="Loading project">
      <div className="animate-pulse px-5 pt-28 md:px-10 md:pt-36">
        <div className="h-3 w-24 bg-ink/10" />
        <div className="mt-8 h-[clamp(2.5rem,min(7vw,13svh),6.5rem)] w-3/4 max-w-3xl bg-ink/10" />
        <div className="mt-6 h-5 w-full max-w-xl bg-ink/10" />
        <div className="mt-12 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-10 bg-ink/5" />
          ))}
        </div>
        <div className="mt-12 aspect-[16/9] w-full bg-ink/10" />
      </div>
    </main>
  );
}
