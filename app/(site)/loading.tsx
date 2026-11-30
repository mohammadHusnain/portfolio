export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-beige/10 border-t-beige/60" />
          <div
            className="absolute inset-2 animate-spin rounded-full border-[2px] border-beige/5 border-b-beige/40"
            style={{ animationDirection: "reverse", animationDuration: "0.8s" }}
          />
        </div>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-beige/40">
          Loading
        </span>
      </div>
    </div>
  );
}
