import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Challenge from "./components/Challenge";
import Solution from "./components/Solution";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Trust from "./components/Trust";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import { type Language } from "./components/Navigation";

export type Variant = "festival" | "institution";

export default function App() {
  const [variant, setVariant] = useState<Variant>("festival");
  const [language, setLanguage] = useState<Language>("en");

  return (
    <div className="bg-black min-h-screen">
      <Header 
        language={language} 
        onLanguageChange={setLanguage}
        variant={variant}
        onVariantChange={setVariant}
      />
      <Hero variant={variant} language={language} />
      <div id="challenge">
        <Challenge variant={variant} language={language} />
      </div>
      <div id="solution">
        <Solution variant={variant} language={language} />
      </div>
      <div id="features">
        <Features variant={variant} language={language} />
      </div>
      <div id="how-it-works">
        <HowItWorks language={language} />
      </div>
      <Trust variant={variant} language={language} />
      <div id="questions">
        <FAQ language={language} />
      </div>
      <FinalCTA variant={variant} language={language} />
    </div>
  );
}