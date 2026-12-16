// Original mascot: a flat white bot with the site colours turning inside it. Its eyes follow the pointer (see Effects).
export function Mascot({ className = "" }: { className?: string }) {
  return (
    <span className={`blob ${className}`} aria-hidden="true">
      <span className="swirl" />
      <span className="pearl" />
      <span className="eyes">
        <i />
        <i />
      </span>
    </span>
  );
}
