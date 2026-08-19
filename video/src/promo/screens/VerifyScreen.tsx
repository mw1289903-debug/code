import React from "react";
import { theme, headingFont, bodyFont } from "../theme";
import { BackArrowIcon } from "../icons";

const OtpBox: React.FC = () => (
  <div
    style={{
      width: 38,
      height: 46,
      border: "1.5px solid #d8d8d8",
      borderRadius: 8,
    }}
  />
);

export const VerifyScreen: React.FC = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      position: "relative",
      background:
        "radial-gradient(circle at 30% 20%, #5a5a5a 0%, #2c2c2c 70%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        width: "86%",
        background: theme.white,
        borderRadius: 20,
        padding: "26px 24px 30px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 15,
          background: "#f6d9d9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
        }}
      >
        <BackArrowIcon size={14} />
      </div>

      <div
        style={{
          fontFamily: headingFont,
          fontWeight: 900,
          fontSize: 20,
          color: theme.black,
          textAlign: "center",
          marginBottom: 10,
        }}
      >
        Verify Your Identity
      </div>
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 13,
          color: "#666",
          textAlign: "center",
          marginBottom: 6,
        }}
      >
        Enter the 6-digit code sent to
      </div>
      <div
        style={{
          height: 16,
          borderRadius: 8,
          background: "#eee",
          margin: "0 30px 6px",
          filter: "blur(1px)",
        }}
      />
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 12,
          color: theme.red,
          textAlign: "center",
          textDecoration: "underline",
          marginBottom: 20,
          fontWeight: 700,
        }}
      >
        Wrong email? Change it
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginBottom: 18,
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <OtpBox key={i} />
        ))}
      </div>

      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 12,
          color: theme.red,
          textAlign: "center",
          textDecoration: "underline",
          fontWeight: 700,
          marginBottom: 20,
        }}
      >
        ⎘ Paste code
      </div>

      <div
        style={{
          background: "#e59b95",
          borderRadius: 26,
          padding: "14px 0",
          textAlign: "center",
          fontFamily: headingFont,
          fontWeight: 900,
          fontSize: 15,
          color: theme.white,
          letterSpacing: 1,
          marginBottom: 14,
        }}
      >
        Verify
      </div>

      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 12,
          color: "#e59b95",
          textAlign: "center",
          fontWeight: 600,
        }}
      >
        Resend in 28s
      </div>
    </div>
  </div>
);
