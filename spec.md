# Specification

## Summary
**Goal:** Build PersonaLens, a web app that predicts Big Five (OCEAN) personality traits from pasted social media text using heuristic analysis in a Motoko backend, with rich visual results and a neural-network-inspired dark theme.

**Planned changes:**
- Backend Motoko actor with `predictPersonality(text)` returning Big Five trait scores (0–100) computed via keyword/heuristic analysis, and `getPredictionHistory()` returning the last 20 predictions stored in stable memory
- Text input UI with textarea (up to 2000 characters), live character counter, submit button with disabled/loading states, and loading spinner while awaiting results
- Results display with a radar/spider chart and individual labeled progress bars for all five traits, each with a short inline description; results section only shown after a successful prediction
- Recent predictions history panel showing the last 10 entries (truncated snippet, dominant trait, timestamp); clicking an entry reloads its results; panel refreshes after each new prediction
- "How It Works" collapsible section explaining the Big Five/OCEAN model, the text-analysis approach, and an educational/entertainment disclaimer
- Dark-mode theme with deep navy/charcoal backgrounds, neon cyan and magenta accents, subtle circuit/grid background texture, modern sans-serif typography, and smooth animated transitions throughout

**User-visible outcome:** Users can paste social media text, receive a visual Big Five personality breakdown via chart and progress bars, browse past predictions, and read about the OCEAN model — all within a dark, data-science-styled interface.
