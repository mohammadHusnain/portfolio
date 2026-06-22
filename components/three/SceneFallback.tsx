interface SceneFallbackProps {
  label?: string;
}

export function SceneFallback({ label }: SceneFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className="scene-fallback-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
      data-scene-fallback={label ?? "static scene fallback"}
    >
      <div className="absolute left-1/2 top-[12vh] h-[16rem] w-[16rem] -translate-x-1/2 rotate-[-18deg] rounded-[50%] border-[2rem] border-accent/20 shadow-glow sm:h-[32rem] sm:w-[32rem] sm:border-[3.5rem]" />
      <div className="absolute left-[54%] top-[20vh] h-[12rem] w-[12rem] -translate-x-1/2 rotate-[28deg] rounded-[50%] border-[1.25rem] border-coral/20 shadow-glow-coral sm:left-[56%] sm:h-[24rem] sm:w-[24rem] sm:border-[2.5rem]" />
    </div>
  );
}
