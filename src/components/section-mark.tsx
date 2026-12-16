export function SectionMark({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#D7BC8A] uppercase">
      <span className="size-1.5 rounded-full bg-[#D7BC8A]" aria-hidden="true" />
      {children}
    </p>
  );
}
