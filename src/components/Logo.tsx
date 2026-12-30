import Image from "next/image";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-3 text-white">

      {/* Royal Garud Logo */}
      <Image
        src="/images/logo1.png"
        alt="Royal Garud Aviation Ventures Logo"
        width={75}
        height={75}
        priority
        className="h-[50px] w-[50px] md:h-[75px] md:w-[75px] shrink-0 object-contain"
      />

      {/* Company Name */}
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