import { useState } from 'react';
import type { PersonalityTraits, Prediction } from './backend';
import AppLayout from './components/AppLayout';
import TextInputSection from './components/TextInputSection';
import ResultsDisplay from './components/ResultsDisplay';
import HistoryPanel from './components/HistoryPanel';
import HowItWorksSection from './components/HowItWorksSection';

export default function App() {
  const [currentTraits, setCurrentTraits] = useState<PersonalityTraits | null>(null);
  const [analysisText, setAnalysisText] = useState<string>('');

  const handlePredictionComplete = (traits: PersonalityTraits, text: string) => {
    setCurrentTraits(traits);
    setAnalysisText(text);
  };

  const handleHistoryItemClick = (prediction: Prediction) => {
    setCurrentTraits(prediction.traits);
    setAnalysisText(prediction.text);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 circuit-bg opacity-30" />
        <div className="relative container mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-medium mb-6 tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
            AI-Powered Personality Analysis
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Decode Your{' '}
            <span className="gradient-text">Personality</span>
            <br />
            From Your Words
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Paste any social media text and our ML-powered engine analyzes linguistic patterns
            to reveal your Big Five personality traits in seconds.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column: Input + Results */}
          <div className="xl:col-span-2 space-y-6">
            <TextInputSection onPredictionComplete={handlePredictionComplete} />

            <div id="results-section">
              {currentTraits && (
                <ResultsDisplay traits={currentTraits} inputText={analysisText} />
              )}
            </div>

            <HowItWorksSection />
          </div>

          {/* Right Column: History */}
          <div className="xl:col-span-1">
            <HistoryPanel onHistoryItemClick={handleHistoryItemClick} />
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
