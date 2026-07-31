export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[22px] w-[42px] bg-current [clip-path:polygon(0_45%,100%_0,68%_100%,48%_62%)] ${className}`}
    />
  );
}
