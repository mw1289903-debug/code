import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhoneMockup } from "./PhoneMockup";
import { BeatText, crossfadeWindow } from "./BeatText";
import { HomeScreen } from "./screens/HomeScreen";
import { TestScreen } from "./screens/TestScreen";
import { VerifyScreen } from "./screens/VerifyScreen";
import { QuoteScreen } from "./screens/QuoteScreen";

export const BEAT_BOUNDARIES = [0, 180, 480, 690, 840];

const beats = [
  {
    headline: "Every piece of gear we own.",
    subtext:
      "Cameras, lenses, lighting, grip and motion control — the whole rental house in your pocket.",
    Screen: () => <HomeScreen />,
  },
  {
    headline: "Test before you shoot.",
    subtext: "Pick your gear, choose a date and time slot, and confirm.",
    Screen: () => <TestScreen />,
  },
  {
    headline: "Verify once.",
    subtext:
      "Name, job title, email and phone — confirmed in under a minute.",
    Screen: () => <VerifyScreen />,
  },
  {
    headline: "Part two: how the quote builds itself.",
    subtext: "Focus Film Rentals.",
    Screen: () => <QuoteScreen />,
    tag: true,
  },
];

export const PromoVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 30%, #efefef 0%, #dedede 100%)",
      }}
    >
      <PhoneMockup>
        {beats.map((beat, i) => {
          const start = BEAT_BOUNDARIES[i];
          const end = BEAT_BOUNDARIES[i + 1];
          const opacity = crossfadeWindow(
            frame,
            start,
            end,
            i === 0,
            i === beats.length - 1,
            14,
          );
          if (opacity <= 0) return null;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                opacity,
              }}
            >
              <beat.Screen />
            </div>
          );
        })}
      </PhoneMockup>

      {beats.map((beat, i) => (
        <BeatText
          key={i}
          headline={beat.headline}
          subtext={beat.subtext}
          start={BEAT_BOUNDARIES[i]}
          end={BEAT_BOUNDARIES[i + 1]}
          isFirst={i === 0}
          isLast={i === beats.length - 1}
          tag={beat.tag}
        />
      ))}
    </AbsoluteFill>
  );
};
