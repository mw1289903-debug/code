import React from "react";
import { theme, headingFont, bodyFont } from "../theme";
import { BottomNav } from "../PhoneChrome";
import { CameraIcon, HeartIcon, FilterIcon, CartIcon, MinusIcon, PlusIcon } from "../icons";

const Crumb: React.FC<{ label: string; last?: boolean }> = ({
  label,
  last,
}) => (
  <span
    style={{
      fontFamily: bodyFont,
      fontSize: 12,
      color: last ? theme.black : theme.red,
      textDecoration: last ? "none" : "underline",
      fontWeight: 700,
      whiteSpace: "nowrap",
    }}
  >
    {label}
  </span>
);

const ProductCard: React.FC<{
  name: string;
  showStepper?: boolean;
}> = ({ name, showStepper }) => (
  <div
    style={{
      flex: 1,
      background: theme.white,
      borderRadius: 14,
      boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
      padding: 14,
      display: "flex",
      flexDirection: "column",
      gap: 10,
    }}
  >
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <HeartIcon size={16} />
    </div>
    <div
      style={{
        background: "#f1f1f1",
        borderRadius: 10,
        height: 76,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: -18,
      }}
    >
      <CameraIcon size={30} color="#9c9c9c" />
    </div>
    <div
      style={{
        fontFamily: headingFont,
        fontWeight: 900,
        fontSize: 12,
        color: theme.black,
        letterSpacing: 0.2,
      }}
    >
      {name}
    </div>
    {showStepper ? (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            border: `1.5px solid ${theme.red}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MinusIcon size={11} />
        </div>
        <span
          style={{ fontFamily: bodyFont, fontWeight: 700, fontSize: 13 }}
        >
          1
        </span>
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            border: `1.5px solid ${theme.red}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PlusIcon size={11} color={theme.red} />
        </div>
        <div style={{ flex: 1 }} />
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: 13,
            background: theme.red,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CartIcon size={13} />
        </div>
      </div>
    ) : null}
    <div
      style={{
        background: theme.red,
        borderRadius: 20,
        padding: "9px 0",
        textAlign: "center",
        fontFamily: headingFont,
        fontWeight: 900,
        fontSize: 11,
        color: theme.white,
        letterSpacing: 0.4,
      }}
    >
      VIEW DETAILS
    </div>
  </div>
);

export const QuoteScreen: React.FC<{ showToast?: boolean }> = ({
  showToast = true,
}) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: "#fafafa",
      position: "relative",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <div style={{ padding: "46px 22px 0", flex: 1, overflow: "hidden" }}>
      {showToast ? (
        <div
          style={{
            background: theme.white,
            borderRadius: 10,
            borderLeft: "5px solid #3fa54a",
            boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
            padding: "12px 14px",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontFamily: headingFont,
              fontWeight: 900,
              fontSize: 13,
              color: theme.black,
              marginBottom: 4,
            }}
          >
            Equipment Added to Quote List Successfully!
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 10.5,
              color: "#8a8a8a",
              lineHeight: 1.5,
            }}
          >
            ARRI ALEXA Mini LF, MacBook Pro 14-inch, Fluid Head 2575, ARRI
            Follow Focus FF-5, V-Mount Battery 26V, CINE HD tripod added as
            associated equipment.
          </div>
        </div>
      ) : null}

      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 16,
          alignItems: "center",
        }}
      >
        <Crumb label="Rental" />
        <span style={{ color: "#ccc" }}>›</span>
        <Crumb label="Cameras" />
        <span style={{ color: "#ccc" }}>›</span>
        <Crumb label="Digital Cinema" />
        <span style={{ color: "#ccc" }}>›</span>
        <Crumb label="Full Frame" last />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            flex: 1,
            background: theme.white,
            borderRadius: 24,
            padding: "13px 18px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            fontFamily: bodyFont,
            fontSize: 13,
            color: "#a5a5a5",
          }}
        >
          Search for cameras or gears
        </div>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            border: `1.5px solid ${theme.red}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <FilterIcon size={18} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
        <ProductCard name="ARRI ALEXA MINI LF" showStepper />
        <ProductCard name="Sony VENICE 2 8K" />
      </div>
      <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
        <ProductCard name="Fluid Head 2575" />
        <ProductCard name="ARRI Follow Focus" />
      </div>
      <div style={{ display: "flex", gap: 14, opacity: 0.5 }}>
        <ProductCard name="Dynacore V-Mount" />
        <ProductCard name="CINE HD Tripod" />
      </div>
    </div>

    <BottomNav active="rental" />
  </div>
);
