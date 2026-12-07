/** The ministry's circular monogram (white mark from the official logo) on a plum disc. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-plum-700 ring-1 ring-lilac-300/25"
      style={{ width: size, height: size }}
    >
      <img src="/brand/logo-mark.png" alt="" width={size * 0.78} height={size * 0.78} className="block" />
    </span>
  );
}
