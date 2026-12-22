const icons = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  academy: "m2 9 10-5 10 5-10 5L2 9Zm4 2v6c3 3 9 3 12 0v-6m4-2v7",
  placement:
    "M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm4 0V5h8v3M3 13c5 3 13 3 18 0m-9 1v3",
  solutions: "M2 12 6 6l4 1 4-1 4 1 4 6-4 3-4 4-3-1-6-5-3-2Zm8-5-3 5 2 2 4-3 5 5",
  compass: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4 6-2 6-6 2 2-6 6-2Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m5 5 14 14M19 5 5 19",
  plane: "M22 2 9 15m13-13-4 20-5-9-10-4L22 2Z",
} as const;
export type IconName = keyof typeof icons;
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}
