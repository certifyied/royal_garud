import Image from "next/image";

export function Logo() {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 md:gap-3 text-white">

      {/* Royal Garud Logo */}
      <Image
        src="/images/logo1.png"
        alt="Royal Garud Aviation Ventures Logo"
        width={75}
        height={75}
        priority
        className="h-[48px] w-[38px] md:h-[75px] md:w-[75px] shrink-0 object-contain"
      />

      {/* Company Name */}
      <span>
        <span className="block whitespace-nowrap font-display text-[15px] sm:text-[17px] md:text-[19px] leading-none font-bold tracking-[.08em] md:tracking-[.11em]">
          ROYAL GARUD
        </span>

        {/* Company Subtitle - Desktop Only */}
        <span className="hidden lg:block mt-1 whitespace-nowrap text-xs font-semibold tracking-[.035em] text-[#e4c78c]">
          AVIATION VENTURES PVT. LTD.
        </span>
      </span>

    </span>
  );
}