import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme, headingFont, bodyFont } from "./theme";

export const crossfadeWindow = (
  frame: number,
  start: number,
  end: number,
  isFirst: boolean,
  isLast: boolean,
  fadeHalf = 12,
) => {
  const fadeIn = isFirst
    ? 1
    : interpolate(frame, [start - fadeHalf, start + fadeHalf], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const fadeOut = isLast
    ? 1
    : interpolate(frame, [end - fadeHalf, end + fadeHalf], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  return Math.min(fadeIn, fadeOut);
};

export const BeatText: React.FC<{
  headline: string;
  subtext: string;
  start: number;
  end: number;
  isFirst: boolean;
  isLast: boolean;
  tag?: boolean;
}> = ({ headline, subtext, start, end, isFirst, isLast, tag }) => {
  const frame = useCurrentFrame();
  const opacity = crossfadeWindow(frame, start, end, isFirst, isLast, 14);
  const riseIn = interpolate(frame, [start, start + 16], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 1470,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 70px",
        opacity,
        transform: `translateY(${riseIn}px)`,
      }}
    >
      <div
        style={{
          fontFamily: headingFont,
          fontWeight: 900,
          fontSize: tag ? 60 : 52,
          color: theme.red,
          textAlign: "center",
          lineHeight: 1.12,
          marginBottom: 26,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 500,
          fontSize: tag ? 34 : 30,
          color: tag ? "#555" : "#3f3f3f",
          textAlign: "center",
          lineHeight: 1.45,
        }}
      >
        {subtext}
      </div>
    </div>
  );
};
