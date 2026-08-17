import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "./theme";

export type PortfolioIntroProps = {
  name: string;
  role: string;
  tagline: string;
};

const Blob: React.FC<{
  color: string;
  size: number;
  x: number;
  y: number;
  delay: number;
}> = ({ color, size, x, y, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drift = spring({ frame: frame - delay, fps, config: { damping: 200 } });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        filter: "blur(140px)",
        opacity: 0.35 * drift,
        transform: `translateY(${interpolate(drift, [0, 1], [60, 0])}px)`,
      }}
    />
  );
};

export const PortfolioIntro: React.FC<PortfolioIntroProps> = ({
  name,
  role,
  tagline,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const nameIn = enter(10);
  const roleIn = enter(22);
  const taglineIn = enter(36);
  const lineIn = enter(30);

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg, opacity: fadeOut }}>
      <Blob color={theme.accent2} size={700} x={-200} y={-200} delay={0} />
      <Blob color={theme.accent1} size={620} x={1450} y={220} delay={8} />
      <Blob color={theme.accent3} size={560} x={260} y={760} delay={16} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingLeft: 160,
          paddingRight: 160,
          fontFamily: theme.fontBody,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: theme.textDim,
            fontSize: 30,
            letterSpacing: 2,
            textTransform: "uppercase",
            opacity: enter(0),
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: theme.accent3,
              boxShadow: `0 0 24px ${theme.accent3}`,
            }}
          />
          Открыт для проектов
        </div>

        <h1
          style={{
            margin: "28px 0 0",
            fontFamily: theme.fontDisplay,
            fontSize: 118,
            fontWeight: 700,
            lineHeight: 1.05,
            color: theme.text,
            opacity: nameIn,
            transform: `translateY(${interpolate(nameIn, [0, 1], [50, 0])}px)`,
          }}
        >
          {name}
        </h1>

        <h2
          style={{
            margin: "10px 0 0",
            fontFamily: theme.fontDisplay,
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 1.1,
            backgroundImage: theme.gradient,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            opacity: roleIn,
            transform: `translateY(${interpolate(roleIn, [0, 1], [50, 0])}px)`,
          }}
        >
          {role}
        </h2>

        <div
          style={{
            marginTop: 40,
            height: 4,
            width: interpolate(lineIn, [0, 1], [0, 620]),
            borderRadius: 4,
            backgroundImage: theme.gradient,
          }}
        />

        <p
          style={{
            marginTop: 36,
            maxWidth: 1100,
            fontSize: 40,
            lineHeight: 1.45,
            color: theme.textDim,
            opacity: taglineIn,
            transform: `translateY(${interpolate(taglineIn, [0, 1], [30, 0])}px)`,
          }}
        >
          {tagline}
        </p>

        <div
          style={{
            marginTop: 56,
            fontFamily: theme.fontMono,
            fontSize: 34,
            color: theme.accent3,
            opacity: enter(60),
          }}
        >
          github.com/YugayV
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
