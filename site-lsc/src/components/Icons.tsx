const base = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const SearchIcon = () => (
  <svg {...base}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
);
export const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg {...base} width={size} height={size}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowDown = ({ size = 16 }: { size?: number }) => (
  <svg {...base} width={size} height={size}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);
export const ExternalIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...base} width={size} height={size}><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></svg>
);
export const ImageIcon = ({ size = 28 }: { size?: number }) => (
  <svg {...base} width={size} height={size} strokeWidth={1.5}><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 17l-5-5-9 8" /></svg>
);
export const CodeIcon = ({ size = 20 }: { size?: number }) => (
  <svg {...base} width={size} height={size}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
);
