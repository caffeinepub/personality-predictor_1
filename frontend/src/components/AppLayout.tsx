import type { ReactNode } from 'react';
import { Heart } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'personalens');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-neon-cyan/30 bg-neon-cyan/5">
              <img
                src="/assets/generated/app-logo.dim_256x256.png"
                alt="PersonaLens Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-display font-bold text-lg gradient-text">PersonaLens</span>
              <span className="hidden sm:block text-xs text-muted-foreground leading-none mt-0.5">
                Personality Prediction Engine
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            <a
              href="#results-section"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
            >
              Analyze
            </a>
            <a
              href="#how-it-works"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
            >
              How It Works
            </a>
            <div className="ml-2 px-2.5 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-medium">
              OCEAN Model
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative w-full h-48 md:h-64 overflow-hidden">
        <img
          src="/assets/generated/hero-banner.dim_1400x500.png"
          alt="Neural Network Visualization"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 mt-8">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded overflow-hidden border border-neon-cyan/20">
                <img
                  src="/assets/generated/app-logo.dim_256x256.png"
                  alt="PersonaLens"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-display font-semibold text-sm gradient-text">PersonaLens</p>
                <p className="text-xs text-muted-foreground">Big Five Personality Prediction</p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                For educational and entertainment purposes only.
                Results are not scientifically validated.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-1">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                Built with <Heart className="w-3 h-3 text-neon-magenta fill-current" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-cyan hover:underline"
                >
                  caffeine.ai
                </a>
              </p>
              <p className="text-xs text-muted-foreground">© {year} PersonaLens</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
