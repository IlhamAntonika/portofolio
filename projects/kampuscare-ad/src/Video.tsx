import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { HookScene } from "./scenes/HookScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { IntroScene } from "./scenes/IntroScene";
import { StatusDemoScene } from "./scenes/StatusDemoScene";
import { ReportDemoScene } from "./scenes/ReportDemoScene";
import { OutroScene } from "./scenes/OutroScene";

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1220" }}>
      <Sequence from={0} durationInFrames={240} name="Hook">
        <HookScene />
      </Sequence>
      <Sequence from={240} durationInFrames={270} name="Problem">
        <ProblemScene />
      </Sequence>
      <Sequence from={510} durationInFrames={210} name="Intro">
        <IntroScene />
      </Sequence>
      <Sequence from={720} durationInFrames={420} name="StatusDemo">
        <StatusDemoScene />
      </Sequence>
      <Sequence from={1140} durationInFrames={450} name="ReportDemo">
        <ReportDemoScene />
      </Sequence>
      <Sequence from={1590} durationInFrames={660} name="Outro">
        <OutroScene />
      </Sequence>

      {/* Musik latar */}
      <Audio src={staticFile("audio/music.wav")} volume={0.16} />

      {/* Voiceover per adegan (disinkronkan dengan <Sequence>) */}
      <Sequence from={6} name="VO-1">
        <Audio src={staticFile("audio/vo1.wav")} volume={1} />
      </Sequence>
      <Sequence from={246} name="VO-2">
        <Audio src={staticFile("audio/vo2.wav")} volume={1} />
      </Sequence>
      <Sequence from={516} name="VO-3">
        <Audio src={staticFile("audio/vo3.wav")} volume={1} />
      </Sequence>
      <Sequence from={730} name="VO-4">
        <Audio src={staticFile("audio/vo4.wav")} volume={1} />
      </Sequence>
      <Sequence from={1150} name="VO-5">
        <Audio src={staticFile("audio/vo5.wav")} volume={1} />
      </Sequence>
      <Sequence from={1604} name="VO-6">
        <Audio src={staticFile("audio/vo6.wav")} volume={1} />
      </Sequence>
    </AbsoluteFill>
  );
};
