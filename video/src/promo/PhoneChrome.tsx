import React from "react";
import { theme, headingFont, bodyFont } from "./theme";
import {
  SearchIcon,
  CartIcon,
  HomeIcon,
  PlusIcon,
  PersonIcon,
} from "./icons";

export const StatusBar: React.FC = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 26px 4px",
      fontFamily: bodyFont,
      fontWeight: 700,
      fontSize: 17,
      color: theme.black,
    }}
  >
    <span>5:23</span>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <span style={{ fontSize: 14 }}>••••</span>
      <span style={{ fontSize: 14 }}>📶</span>
      <span
        style={{
          fontSize: 12,
          border: `1.5px solid ${theme.black}`,
          borderRadius: 3,
          padding: "0 3px",
        }}
      >
        84%
      </span>
    </div>
  </div>
);

export const TopBar: React.FC<{
  greeting: string;
  cartCount?: number;
}> = ({ greeting, cartCount }) => (
  <div
    style={{
      background: theme.charcoal,
      padding: "16px 22px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        color: theme.white,
        fontFamily: headingFont,
        fontWeight: 900,
        fontSize: 20,
        maxWidth: 140,
        lineHeight: 1.05,
      }}
    >
      <span style={{ fontSize: 22 }}>👋</span>
      <span>{greeting}</span>
    </div>
    <div
      style={{
        fontFamily: headingFont,
        fontWeight: 900,
        color: theme.white,
        fontSize: 30,
        letterSpacing: 1,
        textAlign: "center",
      }}
    >
      FOCUS
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 9,
          letterSpacing: 3,
          fontWeight: 600,
          color: "#c9c9c9",
          marginTop: -4,
        }}
      >
        FILM RENTALS
      </div>
    </div>
    <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
      <SearchIcon size={24} />
      <div style={{ position: "relative" }}>
        <CartIcon size={26} />
        {cartCount ? (
          <div
            style={{
              position: "absolute",
              top: -8,
              right: -8,
              background: theme.red,
              color: theme.white,
              fontSize: 11,
              fontWeight: 800,
              width: 18,
              height: 18,
              borderRadius: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: bodyFont,
            }}
          >
            {cartCount}
          </div>
        ) : null}
      </div>
    </div>
  </div>
);

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}> = ({ icon, label, active }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      color: active ? theme.red : theme.white,
    }}
  >
    {icon}
    <span
      style={{
        fontFamily: headingFont,
        fontWeight: 900,
        fontSize: 11,
        letterSpacing: 0.4,
      }}
    >
      {label}
    </span>
  </div>
);

export const BottomNav: React.FC<{
  active: "home" | "rental" | "test" | "profile";
}> = ({ active }) => (
  <div
    style={{
      background: theme.charcoal,
      padding: "14px 30px 18px",
      display: "flex",
      justifyContent: "space-between",
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
    }}
  >
    <NavItem
      icon={
        <HomeIcon size={24} color={active === "home" ? theme.red : "#fff"} />
      }
      label="HOME"
      active={active === "home"}
    />
    <NavItem
      icon={
        <CartIcon size={24} color={active === "rental" ? theme.red : "#fff"} />
      }
      label="RENTAL"
      active={active === "rental"}
    />
    <NavItem
      icon={
        <PlusIcon size={24} color={active === "test" ? theme.red : "#fff"} />
      }
      label="TEST"
      active={active === "test"}
    />
    <NavItem
      icon={
        <PersonIcon
          size={24}
          color={active === "profile" ? theme.red : "#fff"}
        />
      }
      label="PROFILE"
      active={active === "profile"}
    />
  </div>
);
