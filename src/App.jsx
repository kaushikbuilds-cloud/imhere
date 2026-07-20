import { useState } from "react";
import Universe from "./components/three/Universe";
import CustomCursor from "./components/layout/CustomCursor";
import LoadingScreen from "./components/layout/LoadingScreen";
import ScrollProgress from "./components/layout/ScrollProgress";
import SoundToggle from "./components/layout/SoundToggle";
import Letterbox from "./components/layout/Letterbox";
import FilmGrain from "./components/layout/FilmGrain";
import CinematicVignette from "./components/layout/CinematicVignette";
import ChapterCard from "./components/ui/ChapterCard";
import useLenis from "./hooks/useLenis";
import useScrollProgress from "./hooks/useScrollProgress";
import useReducedMotion from "./hooks/useReducedMotion";
import { unlockAudio } from "./utils/audioManager";

import Opening from "./scenes/Opening";
import Scene1Universe from "./scenes/Scene1Universe";
import Scene2PhotoFrame from "./scenes/Scene2PhotoFrame";
import Scene3Timeline from "./scenes/Scene3Timeline";
import Scene4Heartbeat from "./scenes/Scene4Heartbeat";
import Scene5Rain from "./scenes/Scene5Rain";
import Scene6Letter from "./scenes/Scene6Letter";
import Scene7StarNotes from "./scenes/Scene7StarNotes";
import Scene8Promise from "./scenes/Scene8Promise";
import Scene9ThanglishPoetry from "./scenes/Scene9ThanglishPoetry";
import FinalScene from "./scenes/FinalScene";

function App() {
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const reducedMotion = useReducedMotion();

  useLenis({ enabled: started });
  useScrollProgress();

  const handleBegin = () => {
    unlockAudio();
    setStarted(true);
  };

  return (
    <>
      <a href="#promise" className="skip-link">
        Skip intro
      </a>

      <Universe reducedMotion={reducedMotion} />
      <CinematicVignette />
      <FilmGrain />
      <Letterbox />
      <CustomCursor />
      <ScrollProgress />
      <SoundToggle muted={muted} setMuted={setMuted} />
      <LoadingScreen onBegin={handleBegin} />

      <main id="story" className="relative">
        <Opening started={started} />

        <ChapterCard roman="I" title="The Promise" />
        <Scene1Universe />

        <ChapterCard roman="II" title="Us" />
        <Scene2PhotoFrame defaultSrc="/images/us.jpg" />
        <Scene3Timeline />

        <ChapterCard roman="III" title="The Heart" />
        <Scene4Heartbeat />

        <ChapterCard roman="IV" title="The Storm" />
        <Scene5Rain />

        <ChapterCard roman="V" title="The Letter" />
        <Scene6Letter />

        <ChapterCard roman="VI" title="Constellations" />
        <Scene7StarNotes />

        <ChapterCard roman="VII" title="Forever" />
        <Scene8Promise />
        <Scene9ThanglishPoetry />

        <ChapterCard roman="VIII" title="Until My Last Breath" />
        <FinalScene />
      </main>
    </>
  );
}

export default App;
