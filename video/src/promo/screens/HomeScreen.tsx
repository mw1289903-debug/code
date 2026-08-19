import React from "react";
import { theme, headingFont } from "../theme";
import { StatusBar, TopBar, BottomNav } from "../PhoneChrome";
import { CameraIcon } from "../icons";

const CategoryCard: React.FC<{ label: string; flex?: number }> = ({
  label,
  flex = 1,
}) => (
  <div
    style={{
      flex,
      background: theme.white,
      borderRadius: 14,
      boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      padding: "18px 8px",
      minHeight: 110,
    }}
  >
    <CameraIcon size={34} color={theme.charcoal} />
    <span
      style={{
        fontFamily: headingFont,
        fontWeight: 900,
        fontSize: 13,
        color: theme.black,
        textAlign: "center",
        letterSpacing: 0.2,
      }}
    >
      {label}
    </span>
  </div>
);

export const HomeScreen: React.FC = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: "#fafafa",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <StatusBar />
    <TopBar greeting="Hello" />

    <div style={{ padding: "20px 22px", flex: 1, overflow: "hidden" }}>
      <div
        style={{
          background: theme.black,
          borderRadius: 16,
          height: 150,
          position: "relative",
          overflow: "hidden",
          marginBottom: 22,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "72%",
            height: "100%",
            background: theme.red,
            clipPath: "polygon(0 0, 78% 0, 58% 100%, 0% 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            padding: "22px 24px",
            color: theme.white,
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 18,
            lineHeight: 1.5,
          }}
        >
          Your Film, Your Vision
          <br />
          Rent Professional Equipment Today
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
        }}
      >
        <span
          style={{
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 17,
            color: theme.black,
            letterSpacing: 0.4,
          }}
        >
          CATEGORIES
        </span>
        <span
          style={{
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 14,
            color: theme.red,
          }}
        >
          Search ▸
        </span>
      </div>

      <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
        <CategoryCard label="CAMERAS" />
        <CategoryCard label="LENSES" />
      </div>
      <div style={{ display: "flex", gap: 14, marginBottom: 26 }}>
        <CategoryCard label="CAMERA ACCESSORIES" />
        <CategoryCard label="GRIP" />
        <CategoryCard label="MOTION CONTROL" />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
        }}
      >
        <span
          style={{
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 17,
            color: theme.black,
            letterSpacing: 0.4,
          }}
        >
          MOST RENTED
        </span>
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        <CategoryCard label="ARRI ALEXA MINI LF" />
        <CategoryCard label="SONY VENICE 2 8K" />
      </div>
    </div>

    <BottomNav active="home" />
  </div>
);
