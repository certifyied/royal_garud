export function Logo() {
  return (
    <span className="inline-flex items-center gap-3 text-white">
      <svg
        width="49"
        height="42"
        viewBox="0 0 58 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0 text-gold"
      >
        <path
          fill="currentColor"
          d="M1 6 24 16l5 8 5-8L57 6 47 19l-10 3-8 15-8-15-10-3L1 6Zm8 15 11 4 5 8-9-4-7-8Zm40 0-11 4-5 8 9-4 7-8ZM23 36l6 4 6-4-6 9-6-9Z"
        />
        <path fill="currentColor" d="m25 12 4-5 7 2-6 3-1 6-4-6Z" />
      </svg>
      <span>
        <span className="block font-display text-[19px] leading-none font-bold tracking-[.11em]">
          ROYAL GARUD
        </span>
        <span className="mt-1 block text-xs font-semibold tracking-[.035em] text-[#e4c78c]">
          AVIATION VENTURES PVT. LTD.
        </span>
      </span>
    </span>
  );
}
