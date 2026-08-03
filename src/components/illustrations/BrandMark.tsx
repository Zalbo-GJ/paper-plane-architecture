export default function BrandMark({
  className = "",
  heightClass = "h-[56px]",
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.svg"
      alt=""
      aria-hidden="true"
      className={`inline-block w-auto ${heightClass} ${className}`}
    />
  );
}
