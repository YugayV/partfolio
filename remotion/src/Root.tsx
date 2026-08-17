import React from "react";
import { Composition } from "remotion";
import { PortfolioIntro } from "./PortfolioIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PortfolioIntro"
      component={PortfolioIntro}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{
        name: "Yugay Vitaliy",
        role: "Backend & ML разработчик",
        tagline: "AI/ML-системы для трейдинга, дашбордов и автоматизации",
      }}
    />
  );
};
