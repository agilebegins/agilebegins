export default function MarqueeDivider() {
  const ticker =
    "✦ REAL-TIME CODE ALONGS ✦ ZERO PASSIVE LECTURES ✦ OPEN SOURCE EVERYTHING ✦ SHIP BY MINUTE 45 ✦";

  return (
    <div className="w-full bg-brand-blue text-white border-y-2 border-border-dark py-2.5 overflow-hidden select-none">
      <div className="animate-marquee whitespace-nowrap font-ticker-text uppercase tracking-widest text-xs sm:text-sm font-bold flex items-center gap-8">
        <span>{ticker}</span>
        <span>{ticker}</span>
        <span>{ticker}</span>
      </div>
    </div>
  );
}
