export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.svg"
      alt=""
      aria-hidden="true"
      className={`inline-block h-[28px] w-auto ${className}`}
    />
  );
}
