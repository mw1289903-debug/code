import React from "react";
import { theme, headingFont, bodyFont } from "../theme";
import { StatusBar, TopBar, BottomNav } from "../PhoneChrome";
import { BackArrowIcon, GlobeIcon, ClockIcon, CalendarIcon } from "../icons";

const FieldPill: React.FC<{ icon: React.ReactNode; label: string }> = ({
  icon,
  label,
}) => (
  <div
    style={{
      background: theme.white,
      borderRadius: 30,
      padding: "16px 20px",
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginBottom: 16,
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    }}
  >
    <div
      style={{
        width: 30,
        height: 30,
        borderRadius: 15,
        background: theme.red,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <span
      style={{
        fontFamily: bodyFont,
        fontSize: 15,
        color: "#9a9a9a",
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  </div>
);

export const TestScreen: React.FC = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      background: theme.white,
    }}
  >
    <StatusBar />
    <TopBar greeting="Hello, Mohamed" cartCount={1} />

    <div
      style={{
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(180deg, #6b6b6b 0%, #454545 45%, #333333 100%)",
      }}
    >
      <div style={{ padding: "26px 24px 0" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              background: "#f6d9d9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BackArrowIcon size={16} />
          </div>
          <span
            style={{
              fontFamily: headingFont,
              fontWeight: 900,
              fontSize: 20,
              color: theme.white,
              letterSpacing: 0.3,
            }}
          >
            BOOK YOUR TEST NOW!
          </span>
        </div>

        <FieldPill icon={<GlobeIcon size={16} />} label="Location Type" />
        <FieldPill icon={<ClockIcon size={16} />} label="Time Slot" />
        <FieldPill icon={<CalendarIcon size={16} />} label="Date" />
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ padding: "0 24px 96px" }}>
        <div
          style={{
            background: theme.red,
            borderRadius: 30,
            padding: "18px 0",
            textAlign: "center",
            fontFamily: headingFont,
            fontWeight: 900,
            fontSize: 17,
            color: theme.white,
            letterSpacing: 1,
            boxShadow: "0 6px 14px rgba(200,39,43,0.35)",
          }}
        >
          CONFIRM
        </div>
      </div>
    </div>

    <BottomNav active="test" />
  </div>
);
