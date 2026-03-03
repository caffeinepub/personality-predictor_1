import { useState } from 'react';
import { ChevronDown, Brain, Zap, BarChart3, AlertTriangle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const OCEAN_TRAITS = [
  {
    letter: 'O',
    name: 'Openness',
    color: '#22d3ee',
    desc: 'Curiosity, creativity, and appreciation for art, emotion, adventure, and unusual ideas.',
  },
  {
    letter: 'C',
    name: 'Conscientiousness',
    color: '#a78bfa',
    desc: 'Tendency to be organized, dependable, self-disciplined, and goal-directed.',
  },
  {
    letter: 'E',
    name: 'Extraversion',
    color: '#f472b6',
    desc: 'Energy, positive emotions, assertiveness, sociability, and the tendency to seek stimulation.',
  },
  {
    letter: 'A',
    name: 'Agreeableness',
    color: '#4ade80',
    desc: 'Tendency to be compassionate, cooperative, and trusting toward others.',
  },
  {
    letter: 'N',
    name: 'Neuroticism',
    color: '#fb923c',
    desc: 'Tendency to experience negative emotions like anxiety, anger, or depression.',
  },
];

export default function HowItWorksSection() {
  return (
    <div id="how-it-works" className="glass-card rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center">
          <Brain className="w-5 h-5 text-neon-purple" />
        </div>
        <div>
          <h2 className="font-display font-semibold text-lg text-foreground">How It Works</h2>
          <p className="text-sm text-muted-foreground">Understanding the science behind the predictions</p>
        </div>
      </div>

      <Accordion type="multiple" className="space-y-2">
        {/* OCEAN Model */}
        <AccordionItem value="ocean" className="border border-border/40 rounded-lg px-4 bg-background/30">
          <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline py-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-neon-cyan" />
              The Big Five (OCEAN) Personality Model
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-4 space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              The Big Five personality model is one of the most widely accepted frameworks in personality psychology.
              It describes personality across five broad dimensions, often remembered by the acronym <strong className="text-neon-cyan">OCEAN</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {OCEAN_TRAITS.map((trait) => (
                <div
                  key={trait.letter}
                  className="flex items-start gap-3 p-3 rounded-lg border"
                  style={{
                    borderColor: trait.color + '30',
                    backgroundColor: trait.color + '08',
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-md text-sm font-bold flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: trait.color + '20', color: trait.color }}
                  >
                    {trait.letter}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{trait.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{trait.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* How Analysis Works */}
        <AccordionItem value="analysis" className="border border-border/40 rounded-lg px-4 bg-background/30">
          <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline py-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-neon-magenta" />
              How Text Analysis Works
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-4 space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our system analyzes your text using heuristic linguistic patterns to estimate personality traits:
            </p>
            <div className="space-y-2">
              {[
                {
                  step: '1',
                  title: 'Text Tokenization',
                  desc: 'Your input is broken down into individual words and linguistic units for analysis.',
                },
                {
                  step: '2',
                  title: 'Pattern Recognition',
                  desc: 'The system identifies linguistic markers associated with each Big Five trait — vocabulary richness, sentence structure, and word choice.',
                },
                {
                  step: '3',
                  title: 'Score Computation',
                  desc: 'Each trait receives a score from 0–100 based on the frequency and weight of detected patterns.',
                },
                {
                  step: '4',
                  title: 'Result Generation',
                  desc: 'Scores are normalized and presented as percentages, with the highest-scoring trait identified as dominant.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-3 items-start">
                  <span className="w-5 h-5 rounded-full bg-neon-magenta/20 border border-neon-magenta/30 text-neon-magenta text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Disclaimer */}
        <AccordionItem value="disclaimer" className="border border-orange-500/30 rounded-lg px-4 bg-orange-500/5">
          <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline py-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              Important Disclaimer
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-orange-400">⚠️ For Educational & Entertainment Purposes Only</strong>
              </p>
              <p>
                This tool uses simplified heuristic analysis and is <strong className="text-foreground">not</strong> a
                scientifically validated psychological assessment. Results should not be used for:
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs pl-2">
                <li>Clinical diagnosis or mental health evaluation</li>
                <li>Employment screening or hiring decisions</li>
                <li>Academic research without proper validation</li>
                <li>Making important life decisions</li>
              </ul>
              <p className="text-xs">
                For accurate personality assessment, please consult a licensed psychologist or use
                validated instruments like the NEO-PI-R or BFI.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
