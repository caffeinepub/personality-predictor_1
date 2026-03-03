import { Clock, ChevronRight, Brain, Loader2, RefreshCw } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import type { Prediction, PersonalityTraits } from '../backend';
import { useGetPredictionHistory } from '../hooks/useQueries';

interface HistoryPanelProps {
  onHistoryItemClick: (prediction: Prediction) => void;
}

function getTraitScore(traits: PersonalityTraits, key: keyof PersonalityTraits): number {
  const val = traits[key];
  return typeof val === 'bigint' ? Number(val) : Number(val);
}

function getDominantTrait(traits: PersonalityTraits): { label: string; color: string } {
  const traitMap: Array<{ key: keyof PersonalityTraits; label: string; color: string }> = [
    { key: 'openness', label: 'Openness', color: '#22d3ee' },
    { key: 'conscientiousness', label: 'Conscientiousness', color: '#a78bfa' },
    { key: 'extraversion', label: 'Extraversion', color: '#f472b6' },
    { key: 'agreeableness', label: 'Agreeableness', color: '#4ade80' },
    { key: 'neuroticism', label: 'Neuroticism', color: '#fb923c' },
  ];

  let maxScore = -1;
  let dominant = traitMap[0];
  for (const t of traitMap) {
    const score = getTraitScore(traits, t.key);
    if (score > maxScore) {
      maxScore = score;
      dominant = t;
    }
  }
  return dominant;
}

function formatTimestamp(timestamp: bigint): string {
  // Motoko Time.now() returns nanoseconds
  const ms = Number(timestamp) / 1_000_000;
  const date = new Date(ms);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function HistoryPanel({ onHistoryItemClick }: HistoryPanelProps) {
  const { data: history, isLoading, isError, refetch, isFetching } = useGetPredictionHistory();

  return (
    <div className="glass-card rounded-xl p-5 space-y-4 h-fit xl:sticky xl:top-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-neon-magenta/10 border border-neon-magenta/20 flex items-center justify-center">
            <Clock className="w-4 h-4 text-neon-magenta" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-base text-foreground">Recent Analyses</h2>
            <p className="text-xs text-muted-foreground">Last 10 predictions</p>
          </div>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded"
          title="Refresh history"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <ScrollArea className="h-[480px] xl:h-[600px]">
        <div className="space-y-2 pr-2">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-3 rounded-lg border border-border/40 space-y-2">
                <Skeleton className="h-3 w-3/4 bg-muted/50" />
                <Skeleton className="h-3 w-1/2 bg-muted/50" />
                <div className="flex gap-2">
                  <Skeleton className="h-4 w-16 rounded-full bg-muted/50" />
                  <Skeleton className="h-4 w-12 bg-muted/50" />
                </div>
              </div>
            ))
          ) : isError ? (
            <div className="text-center py-8 space-y-2">
              <p className="text-sm text-muted-foreground">Failed to load history</p>
              <button
                onClick={() => refetch()}
                className="text-xs text-neon-cyan hover:underline"
              >
                Try again
              </button>
            </div>
          ) : !history || history.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-muted/30 flex items-center justify-center mx-auto">
                <Brain className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">No analyses yet</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Submit your first text to see results here
                </p>
              </div>
            </div>
          ) : (
            history.map((prediction, index) => {
              const dominant = getDominantTrait(prediction.traits);
              const snippet = prediction.text.length > 80
                ? prediction.text.slice(0, 80) + '…'
                : prediction.text;
              const timeStr = formatTimestamp(prediction.timestamp);

              return (
                <button
                  key={index}
                  onClick={() => onHistoryItemClick(prediction)}
                  className="w-full text-left p-3 rounded-lg border border-border/40 hover:border-neon-cyan/30 hover:bg-neon-cyan/5 transition-all duration-200 group space-y-2"
                >
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {snippet}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium border"
                        style={{
                          color: dominant.color,
                          borderColor: dominant.color + '40',
                          backgroundColor: dominant.color + '15',
                        }}
                      >
                        {dominant.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{timeStr}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-neon-cyan transition-colors" />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </ScrollArea>

      {history && history.length > 0 && (
        <p className="text-xs text-muted-foreground text-center pt-1 border-t border-border/40">
          {history.length} prediction{history.length !== 1 ? 's' : ''} stored on-chain
        </p>
      )}
    </div>
  );
}
