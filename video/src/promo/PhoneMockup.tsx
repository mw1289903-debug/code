import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

export const PHONE_WIDTH = 620;
export const PHONE_HEIGHT = 1272;

export const PhoneMockup: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200, mass: 1.4 },
    durationInFrames: 26,
  });

  const enterX = interpolate(entrance, [0, 1], [280, 0]);
  const enterOpacity = interpolate(entrance, [0, 1], [0, 1]);
  const enterRotateZ = interpolate(entrance, [0, 1], [7, 0]);

  const tiltToCamera = interpolate(frame, [40, 300], [0, -5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const jitterZ = Math.sin(frame / 95) * 0.5;
  const jitterX = Math.sin(frame / 130 + 1) * 0.6;

  return (
    <div
      style={{
        position: "absolute",
        top: 96,
        left: "50%",
        width: PHONE_WIDTH,
        height: PHONE_HEIGHT,
        marginLeft: -PHONE_WIDTH / 2,
        opacity: enterOpacity,
        transformStyle: "preserve-3d",
        transform: `perspective(1800px) translateX(${enterX}px) rotateZ(${
          enterRotateZ + jitterZ
        }deg) rotateY(${tiltToCamera}deg) rotateX(${jitterX}deg)`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0d0d0d",
          borderRadius: 64,
          padding: 16,
          boxShadow:
            "0 40px 70px rgba(0,0,0,0.28), 0 10px 20px rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            background: theme.white,
            borderRadius: 48,
            overflow: "hidden",
          }}
        >
          {children}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: "50%",
              transform: "translateX(-50%)",
              width: 130,
              height: 26,
              background: "#0d0d0d",
              borderRadius: 13,
              zIndex: 20,
            }}
          />
        </div>
      </div>
    </div>
  );
};
