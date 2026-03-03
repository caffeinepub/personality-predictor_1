import { useMemo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { TooltipProvider, Tooltip as UITooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Info, TrendingUp } from 'lucide-react';
import type { PersonalityTraits } from '../backend';

interface TraitInfo {
  key: keyof PersonalityTraits;
  label: string;
  shortLabel: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const TRAIT_INFO: TraitInfo[] = [
  {
    key: 'openness',
    label: 'Openness',
    shortLabel: 'O',
    description: 'Reflects curiosity, creativity, and openness to new experiences, ideas, and unconventional thinking.',
    color: '#22d3ee',
    bgColor: 'bg-neon-cyan/10',
    borderColor: 'border-neon-cyan/30',
  },
  {
    key: 'conscientiousness',
    label: 'Conscientiousness',
    shortLabel: 'C',
    description: 'Indicates organization, dependability, self-discipline, and goal-directed behavior.',
    color: '#a78bfa',
    bgColor: 'bg-neon-purple/10',
    borderColor: 'border-neon-purple/30',
  },
  {
    key: 'extraversion',
    label: 'Extraversion',
    shortLabel: 'E',
    description: 'Measures sociability, assertiveness, positive emotions, and the tendency to seek stimulation in others.',
    color: '#f472b6',
    bgColor: 'bg-neon-magenta/10',
    borderColor: 'border-neon-magenta/30',
  },
  {
    key: 'agreeableness',
    label: 'Agreeableness',
    shortLabel: 'A',
    description: 'Reflects compassion, cooperation, trust, and concern for social harmony.',
    color: '#4ade80',
    bgColor: 'bg-neon-green/10',
    borderColor: 'border-neon-green/30',
  },
  {
    key: 'neuroticism',
    label: 'Neuroticism',
    shortLabel: 'N',
    description: 'Indicates emotional instability, anxiety, moodiness, and sensitivity to stress.',
    color: '#fb923c',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
  },
];

interface ResultsDisplayProps {
  traits: PersonalityTraits;
  inputText: string;
}

function getTraitScore(traits: PersonalityTraits, key: keyof PersonalityTraits): number {
  const val = traits[key];
  return typeof val === 'bigint' ? Number(val) : Number(val);
}

function getDominantTrait(traits: PersonalityTraits): TraitInfo {
  let maxScore = -1;
  let dominant = TRAIT_INFO[0];
  for (const info of TRAIT_INFO) {
    const score = getTraitScore(traits, info.key);
    if (score > maxScore) {
      maxScore = score;
      dominant = info;
    }
  }
  return dominant;
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ value: number }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg px-3 py-2 text-sm border border-neon-cyan/20">
        <span className="text-neon-cyan font-medium">{payload[0].value}%</span>
      </div>
    );
  }
  return null;
};

export default function ResultsDisplay({ traits, inputText }: ResultsDisplayProps) {
  const radarData = useMemo(() => {
    return TRAIT_INFO.map((info) => ({
      subject: info.label,
      score: getTraitScore(traits, info.key),
      fullMark: 100,
    }));
  }, [traits]);

  const dominantTrait = useMemo(() => getDominantTrait(traits), [traits]);

  return (
    <TooltipProvider>
      <div className="glass-card rounded-xl p-6 space-y-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display font-semibold text-lg text-foreground flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-neon-cyan" />
              Personality Analysis Results
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Based on: "
              <span className="text-foreground/70 italic">
                {inputText.length > 60 ? inputText.slice(0, 60) + '…' : inputText}
              </span>
              "
            </p>
          </div>
          <div
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${dominantTrait.borderColor} ${dominantTrait.bgColor}`}
            style={{ color: dominantTrait.color }}
          >
            Dominant: {dominantTrait.label}
          </div>
        </div>

        {/* Radar Chart */}
        <div className="flex justify-center">
          <div className="w-full max-w-sm h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid
                  stroke="oklch(0.28 0.04 265)"
                  strokeOpacity={0.6}
                />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: 'oklch(0.6 0.04 240)', fontSize: 11, fontFamily: 'Inter' }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: 'oklch(0.5 0.04 240)', fontSize: 9 }}
                  tickCount={4}
                />
                <Radar
                  name="Personality"
                  dataKey="score"
                  stroke="#22d3ee"
                  fill="#22d3ee"
                  fillOpacity={0.15}
                  strokeWidth={2}
                  dot={{ fill: '#22d3ee', r: 4, strokeWidth: 0 }}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trait Progress Bars */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Trait Breakdown
          </h3>
          {TRAIT_INFO.map((info) => {
            const score = getTraitScore(traits, info.key);
            return (
              <div key={info.key} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded text-xs font-bold flex items-center justify-center"
                      style={{ backgroundColor: info.color + '20', color: info.color }}
                    >
                      {info.shortLabel}
                    </span>
                    <span className="text-sm font-medium text-foreground">{info.label}</span>
                    <UITooltip>
                      <TooltipTrigger asChild>
                        <button className="text-muted-foreground hover:text-foreground transition-colors">
                          <Info className="w-3.5 h-3.5" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="max-w-xs text-xs bg-popover border-border text-popover-foreground"
                      >
                        {info.description}
                      </TooltipContent>
                    </UITooltip>
                  </div>
                  <span className="text-sm font-mono font-semibold" style={{ color: info.color }}>
                    {score}%
                  </span>
                </div>
                <div className="h-2 bg-border/60 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${score}%`,
                      background: `linear-gradient(90deg, ${info.color}80, ${info.color})`,
                      boxShadow: `0 0 8px ${info.color}60`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* OCEAN Legend */}
        <div className="pt-2 border-t border-border/40">
          <p className="text-xs text-muted-foreground text-center">
            Based on the{' '}
            <span className="text-neon-cyan font-medium">Big Five (OCEAN)</span>{' '}
            personality model — a scientifically validated framework for personality assessment.
          </p>
        </div>
      </div>
    </TooltipProvider>
  );
}
