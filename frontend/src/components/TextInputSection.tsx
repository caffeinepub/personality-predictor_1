import { useState } from 'react';
import { Sparkles, Loader2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { PersonalityTraits } from '../backend';
import { usePredictPersonality } from '../hooks/useQueries';

const MAX_CHARS = 2000;

const EXAMPLE_TEXTS = [
  "Just finished reading three books this weekend! I love exploring new ideas and perspectives. The world is so fascinating when you dig deep into philosophy and science. Can't wait to discuss these concepts with my study group tomorrow.",
  "Had an amazing time at the party last night! Met so many incredible people and danced until 2am. Life is too short to stay home - let's go out and make memories! Who's down for another adventure this weekend?",
  "Feeling a bit overwhelmed today. There's so much uncertainty in the world and I can't stop worrying about the future. Sometimes I just need to take a deep breath and remind myself that everything will be okay.",
];

interface TextInputSectionProps {
  onPredictionComplete: (traits: PersonalityTraits, text: string) => void;
}

export default function TextInputSection({ onPredictionComplete }: TextInputSectionProps) {
  const [text, setText] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const { mutate: predict, isPending } = usePredictPersonality();

  const handleSubmit = () => {
    if (!text.trim() || isPending) return;

    predict(text, {
      onSuccess: (traits) => {
        onPredictionComplete(traits, text);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
        // Scroll to results
        setTimeout(() => {
          document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      },
    });
  };

  const handleExampleClick = (example: string) => {
    setText(example);
  };

  const handleClear = () => {
    setText('');
    setShowSuccess(false);
  };

  const charCount = text.length;
  const isOverLimit = charCount > MAX_CHARS;
  const isEmpty = text.trim().length === 0;
  const charPercent = Math.min((charCount / MAX_CHARS) * 100, 100);

  return (
    <div className="glass-card rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-semibold text-lg text-foreground">
            Analyze Your Text
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Paste social media posts, tweets, or any personal writing
          </p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-neon-cyan" />
        </div>
      </div>

      {/* Example texts */}
      <div className="flex flex-wrap gap-2">
        <span className="text-xs text-muted-foreground self-center">Try example:</span>
        {['Intellectual', 'Extrovert', 'Anxious'].map((label, i) => (
          <button
            key={label}
            onClick={() => handleExampleClick(EXAMPLE_TEXTS[i])}
            className="text-xs px-2.5 py-1 rounded-full border border-border hover:border-neon-cyan/40 hover:text-neon-cyan hover:bg-neon-cyan/5 text-muted-foreground transition-all duration-200"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <div className="relative">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your social media posts, tweets, status updates, or any personal text here...

The more text you provide, the more accurate the personality analysis will be."
          className="min-h-[180px] resize-none bg-background/50 border-border/60 focus:border-neon-cyan/50 focus:ring-neon-cyan/20 text-foreground placeholder:text-muted-foreground/50 text-sm leading-relaxed transition-all duration-200"
          disabled={isPending}
        />

        {/* Character counter bar */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          {text.length > 0 && (
            <button
              onClick={handleClear}
              className="text-muted-foreground hover:text-foreground transition-colors"
              title="Clear text"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <span className={`text-xs font-mono ${isOverLimit ? 'text-destructive' : charCount > MAX_CHARS * 0.8 ? 'text-yellow-400' : 'text-muted-foreground'}`}>
            {charCount}/{MAX_CHARS}
          </span>
        </div>
      </div>

      {/* Progress bar for character count */}
      <div className="h-0.5 bg-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isOverLimit
              ? 'bg-destructive'
              : charPercent > 80
              ? 'bg-yellow-400'
              : 'bg-neon-cyan'
          }`}
          style={{ width: `${charPercent}%` }}
        />
      </div>

      {/* Submit button */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {isEmpty
            ? 'Enter at least a few sentences for best results'
            : charCount < 50
            ? 'Add more text for better accuracy'
            : `${charCount} characters ready for analysis`}
        </p>

        <Button
          onClick={handleSubmit}
          disabled={isEmpty || isOverLimit || isPending}
          className={`relative px-6 font-medium transition-all duration-300 ${
            showSuccess
              ? 'bg-neon-green/20 border-neon-green/40 text-neon-green'
              : 'bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/20 hover:border-neon-cyan/60 hover:shadow-neon-cyan'
          }`}
          variant="outline"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : showSuccess ? (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Analysis Complete!
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Analyze Personality
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
