import React from "react";

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export const SearchIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#fff",
  strokeWidth = 2.4,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle
      cx="11"
      cy="11"
      r="7"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <line
      x1="16.2"
      y1="16.2"
      x2="21"
      y2="21"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const CartIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#fff",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="10" cy="6" r="3" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M3 9h14l-1.4 9.2a2 2 0 0 1-2 1.8H6.4a2 2 0 0 1-2-1.8L3 9Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <line
      x1="7"
      y1="13"
      x2="15"
      y2="13"
      stroke={color}
      strokeWidth={strokeWidth}
    />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#fff",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 11.5 12 4l8 7.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#fff",
  strokeWidth = 2.4,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <line
      x1="12"
      y1="4"
      x2="12"
      y2="20"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <line
      x1="4"
      y1="12"
      x2="20"
      y2="12"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const PersonIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#fff",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="3.4" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M5 20c1.2-3.6 4-5.4 7-5.4S17.8 16.4 19 20"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const BackArrowIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#c8272b",
  strokeWidth = 2.6,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M15 5 8 12l7 7"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GlobeIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#fff",
  strokeWidth = 2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth={strokeWidth} />
    <ellipse
      cx="12"
      cy="12"
      rx="3.6"
      ry="8.5"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <line
      x1="3.7"
      y1="12"
      x2="20.3"
      y2="12"
      stroke={color}
      strokeWidth={strokeWidth}
    />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#fff",
  strokeWidth = 2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M12 7v5.5l3.6 2.1"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#fff",
  strokeWidth = 2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3.5"
      y="5"
      width="17"
      height="15.5"
      rx="2.4"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <line
      x1="3.5"
      y1="9.5"
      x2="20.5"
      y2="9.5"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <line x1="8" y1="3" x2="8" y2="6.6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="16" y1="3" x2="16" y2="6.6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const HeartIcon: React.FC<IconProps> = ({
  size = 18,
  color = "#c8272b",
  strokeWidth = 2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 20s-7.2-4.4-9.6-9C.8 7.4 3 4 6.6 4c2 0 3.4 1 5.4 3 2-2 3.4-3 5.4-3 3.6 0 5.8 3.4 4.2 7-2.4 4.6-9.6 9-9.6 9Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  </svg>
);

export const FilterIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#c8272b",
  strokeWidth = 2.2,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 6h16M7 12h10M10 18h4"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const CameraIcon: React.FC<IconProps> = ({
  size = 40,
  color = "#8a8a8a",
  strokeWidth = 2,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect
      x="6"
      y="15"
      width="24"
      height="18"
      rx="2.5"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    <path
      d="M30 20l10-4v18l-10-4"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <circle cx="16" cy="24" r="4.5" stroke={color} strokeWidth={strokeWidth} />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({
  size = 16,
  color = "#c8272b",
  strokeWidth = 2.6,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <line
      x1="4"
      y1="12"
      x2="20"
      y2="12"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);
