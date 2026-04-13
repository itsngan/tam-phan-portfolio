import { useState, useCallback } from "react";
import IntroScreen from "@/components/IntroScreen";
import MainMenu from "@/components/MainMenu";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}
      {!showIntro && <MainMenu />}
    </>
  );
};

export default Index;
