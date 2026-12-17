# Word Finder

A mobile-first PWA for finding words from the Collins Scrabble Dictionary (CSW21).

## Tech Stack

- React + TypeScript + Vite
- Tailwind v4 + shadcn/ui
- IBM Plex fonts
- vite-plugin-pwa for offline support
- [@herbcaudill/scrabble-words](https://www.npmjs.com/package/@herbcaudill/scrabble-words) for word data

## Commands

```bash
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm preview    # Preview production build
pnpm vitest run # Run tests
```

## Project Structure

```
src/
  components/
    App.tsx              # Main app shell
    CriteriaList.tsx     # List of criteria with add button
    CriterionRow.tsx     # Single criterion: dropdown + input + remove
    ResultsList.tsx      # Infinite scroll word list
    WordChip.tsx         # Word chip with popover definition
    UpdateNotice.tsx     # Silent service-worker updates, with a fallback button
    updateTiming.ts      # When updates are checked, installed and offered
    useHoldUpdates.ts    # Hold updates for work a reload would lose
    updateHolds.ts       # The holds UpdateNotice checks
    ui/                  # shadcn/ui components
  lib/
    filters.ts           # Filter functions for each search mode
    filters.test.ts      # Filter tests
    words.ts             # Filtering/sorting logic and Criterion type
    words.test.ts        # Word tests
    loadWords.ts         # Imports word data from @herbcaudill/scrabble-words
```

## Search Modes

- Contains
- Starts with
- Ends with
- Does not contain
- Contains any of (letters)
- Contains all of (letters)
- Contains none of (letters)
- Matches regex
- Has length

Multiple criteria combine with AND logic.

## App updates

The app installs new versions silently: while hidden, or on start or a return after 10 minutes away, before any input. Search criteria and the dictionary choice are saved to localStorage on every change, so these reloads lose nothing. Any future state that a reload would lose must block it: a `beforeunload` handler that calls `preventDefault()` for drafts and pending saves, or `useHoldUpdates(held, message)` for work that should not make closing the tab ask first, such as a game in progress. `pnpm test:e2e:pwa` exercises updates with a real service worker, on a preview port unique to each checkout.
