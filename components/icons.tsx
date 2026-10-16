import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/* Realistic gradient-filled gold icons. Each icon has its own gradient id,
   a glossy highlight and a darker base so the glyphs read with depth. */

const GOLD_HI = "#f9e9a0";
const GOLD_MID = "#e4c122";
const GOLD_DEEP = "#a8821a";

function svg(props: IconProps, children: React.ReactNode) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      {children}
    </svg>
  );
}

function GoldGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={GOLD_HI} />
      <stop offset="0.55" stopColor={GOLD_MID} />
      <stop offset="1" stopColor={GOLD_DEEP} />
    </linearGradient>
  );
}

export const BotIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-bot" /></defs>
      <rect x="11.4" y="2.2" width="1.2" height="2" rx="0.6" fill="url(#gg-bot)" />
      <circle cx="12" cy="1.6" r="1.1" fill="url(#gg-bot)" />
      <rect x="4" y="5" width="16" height="9.5" rx="2.4" fill="url(#gg-bot)" />
      <rect x="4.6" y="5.5" width="14.8" height="2.6" rx="1.3" fill="#fff" opacity="0.4" />
      {/* dark visor with glowing eyes */}
      <rect x="6" y="7.4" width="12" height="4.6" rx="1.6" fill="#18181d" opacity="0.88" />
      <circle cx="9" cy="9.7" r="1.5" fill="#f9e9a0" />
      <circle cx="15" cy="9.7" r="1.5" fill="#f9e9a0" />
      <path d="M10 12.6h4" stroke="#18181d" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <rect x="6" y="15" width="12" height="7" rx="2.4" fill="url(#gg-bot)" />
      <rect x="6.6" y="15.5" width="10.8" height="1.8" rx="0.9" fill="#fff" opacity="0.35" />
    </>
  ));

export const ShieldIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-shield" /></defs>
      <path
        d="M12 2.5l7 2.6v5.9c0 4.9-3.1 8.7-7 10.5-3.9-1.8-7-5.6-7-10.5V5.1l7-2.6z"
        fill="url(#gg-shield)"
      />
      <path
        d="M12 3.6l5.2 1.9v5c0 3.9-2.4 6.9-5.2 8.3-2.8-1.4-5.2-4.4-5.2-8.3v-5L12 3.6z"
        fill="#fff"
        opacity="0.22"
      />
      <path
        d="M8.7 11.9l2.2 2.2 4.4-4.8"
        stroke="#fff"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ));

export const ZapIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-zap" /></defs>
      <path d="M12.7 2L4.6 13.2h5.5L8.3 21.5 18.4 9.6h-5.9l2.2-7.6z" fill="url(#gg-zap)" />
      <path d="M12.7 2l-1 3.2 2.5 3H8.3l4.8 6 1.3-2.9h4.5L12.7 2z" fill="#fff" opacity="0.35" />
    </>
  ));

export const ChartIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-chart" /></defs>
      <rect x="3.6" y="11" width="3.4" height="9" rx="1" fill="url(#gg-chart)" />
      <rect x="10.3" y="5.5" width="3.4" height="14.5" rx="1" fill="url(#gg-chart)" />
      <rect x="17" y="13" width="3.4" height="7" rx="1" fill="url(#gg-chart)" />
      <rect x="3.6" y="11" width="3.4" height="2.4" rx="1" fill="#fff" opacity="0.45" />
      <rect x="10.3" y="5.5" width="3.4" height="2.6" rx="1" fill="#fff" opacity="0.45" />
      <rect x="17" y="13" width="3.4" height="2" rx="1" fill="#fff" opacity="0.45" />
      <rect x="3" y="20.4" width="18" height="1" rx="0.5" fill="#18181d" opacity="0.18" />
    </>
  ));

export const BellIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-bell" /></defs>
      <path
        d="M12 2.8c-3.7 0-6.2 2.8-6.2 6.4 0 5-1.5 6.8-2.3 7.6h17c-.8-.8-2.3-2.6-2.3-7.6 0-3.6-2.5-6.4-6.2-6.4z"
        fill="url(#gg-bell)"
      />
      <path d="M7.6 10.6c.6-2.6 2.3-4.4 4.4-5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      <circle cx="12" cy="19.2" r="2.5" fill="url(#gg-bell)" />
      <circle cx="11.2" cy="18.4" r="0.9" fill="#fff" opacity="0.4" />
    </>
  ));

export const FileTextIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-file" /></defs>
      <path d="M13.5 2.5H7c-1.2 0-2 .8-2 2v15c0 1.2.8 2 2 2h10c1.2 0 2-.8 2-2V8l-5.5-5.5z" fill="url(#gg-file)" />
      <path d="M13.5 2.5V8H19.5l-6-5.5z" fill="#fff" opacity="0.35" />
      <path d="M13.5 8V2.5l1.7 1.4 4.3 4.1h-6z" fill="#a8821a" opacity="0.55" />
      <rect x="8" y="11" width="8" height="1.4" rx="0.7" fill="#fff" opacity="0.9" />
      <rect x="8" y="14" width="8" height="1.4" rx="0.7" fill="#fff" opacity="0.9" />
      <rect x="8" y="17" width="5" height="1.4" rx="0.7" fill="#fff" opacity="0.9" />
    </>
  ));

export const EyeIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-eye" /></defs>
      <path
        d="M2.5 12C4.6 6.6 8 4 12 4s7.4 2.6 9.5 8c-2.1 5.4-5.5 8-9.5 8s-7.4-2.6-9.5-8z"
        fill="url(#gg-eye)"
      />
      <path d="M12 15.6c-2 0-3.6-1.6-3.6-3.6S10 8.4 12 8.4s3.6 1.6 3.6 3.6-1.6 3.6-3.6 3.6z" fill="#fff" opacity="0.92" />
      <circle cx="12" cy="12" r="2.5" fill="url(#gg-eye)" />
      <circle cx="12" cy="12" r="1.1" fill="#18181d" />
      <circle cx="11" cy="11" r="0.55" fill="#fff" />
    </>
  ));

export const TrendingUpIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-trend" /></defs>
      <path
        d="M3.2 17.4l6.2-6.2 3.8 3.8L20.6 7.6"
        stroke="url(#gg-trend)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15.2 6.4h6.4v6.4l-2.9-2.9-3.5-3.5z" fill="url(#gg-trend)" />
      <path d="M3.2 17.4l2-2" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
    </>
  ));

export const CoinsIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-coins" /></defs>
      <circle cx="16" cy="7.2" r="5.6" fill="url(#gg-coins)" />
      <circle cx="16" cy="7.2" r="5.6" stroke="#a8821a" strokeWidth="0.8" opacity="0.6" />
      <circle cx="16" cy="7.2" r="3.6" stroke="#a8821a" strokeWidth="1.2" opacity="0.7" />
      <circle cx="8" cy="13.4" r="7.2" fill="url(#gg-coins)" />
      <circle cx="8" cy="13.4" r="7.2" stroke="#a8821a" strokeWidth="1" opacity="0.65" />
      <circle cx="8" cy="13.4" r="4.7" stroke="#a8821a" strokeWidth="1.4" opacity="0.7" />
      <circle cx="8" cy="13.4" r="2.4" fill="#a8821a" opacity="0.4" />
      <path d="M4.9 8.6a5.4 5.4 0 0 1 1.8-2.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    </>
  ));

export const UsersIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-users" /></defs>
      <circle cx="17.4" cy="8" r="2.8" fill="url(#gg-users)" />
      <path d="M13.8 20.6c0-3 2.4-4.9 5.6-5.3 1 1.7 2.1 3.3 3.3 5.3h-8.9z" fill="url(#gg-users)" />
      <circle cx="8.5" cy="7" r="3.3" fill="url(#gg-users)" />
      <circle cx="7.6" cy="5.8" r="1" fill="#fff" opacity="0.4" />
      <path d="M2 20.6c0-3.4 2.9-5.4 6.5-5.4s6.5 2 6.5 5.4H2z" fill="url(#gg-users)" />
      <path d="M4.4 17.4c1-1 2.5-1.6 4.1-1.7" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />
    </>
  ));

export const CheckIcon = (props: IconProps) =>
  svg(props, (
    <>
      <defs><GoldGradient id="gg-check" /></defs>
      <path
        d="M4.4 12.6l5 5L19.6 6.9"
        stroke="url(#gg-check)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.4 12.6l2.2 2.2"
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </>
  ));

/* ------------------------- UI glyphs (stroke, currentColor) ------------------------- */

export const ChevronDownIcon = (props: IconProps) =>
  svg(
    {
      ...props,
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    <path d="M6 9l6 6 6-6" />
  );

export const ArrowRightIcon = (props: IconProps) =>
  svg(
    {
      ...props,
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    <>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </>
  );

export const MenuIcon = (props: IconProps) =>
  svg(
    {
      ...props,
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    <path d="M4 6h16M4 12h16M4 18h16" />
  );

export const XIcon = (props: IconProps) =>
  svg(
    {
      ...props,
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    <path d="M6 6l12 12M18 6L6 18" />
  );
