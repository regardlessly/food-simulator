# Singapore Food Simulator — Session Handoff Plan

## Project Location
**Active working directory:** `/Users/joseph/Documents/Claude/Food-Simulator/`

This is a **standalone static webapp** — no server, no framework, no dependencies. Open `index.html` directly in a browser, or serve with:
```
cd /Users/joseph/Documents/Claude/Food-Simulator
python3 -m http.server 3001
# then open http://localhost:3001
```

---

## What Has Been Built

### File Structure
```
/Users/joseph/Documents/Claude/Food-Simulator/
├── index.html              ← Main app shell
├── css/
│   └── style.css           ← All styles (brand vars + food-* + sd-* sections)
└── js/
    └── food-simulator.js   ← All app logic (~580 lines, single IIFE)
```

### Feature 1: Nutrition Tracker
Users build a day's meals across 4 slots (Breakfast / Lunch / Dinner / Snacks) and see live nutrition bars vs Singapore MOH/HPB daily guidelines.

- **48 dishes** across 5 categories: Rice & Noodles, Bread & Indian, Soups & Porridge, Snacks & Sides, Drinks & Desserts
- **7 nutrients tracked:** Calories (2000 kcal), Carbs (288g), Protein (55g), Fat (67g), Sat Fat (22g), Sodium (2000mg), Sugar (50g)
- Progress bars: green (0–75%), amber (75–100%), red (≥100%) with pulsing overflow marker
- Collapsible education panel with contextual tips per over-limit nutrient
- Tray persists across refreshes via `localStorage` (`food-sim-tray-v1`)

### Feature 2: Meal Showdown (Gamification)
Mini-game: 3 random complete meals (1 main + 1 drink) are generated. User ranks them 🥇🥈🥉 from healthiest to least healthy, then sees if they were correct.

**Health score formula** (lower = healthier):
```
score = (combined_sodium/2000)*0.40 + (combined_satFat/22)*0.30 + (combined_sugar/50)*0.20 + (|combined_cal - 600|/600)*0.10
```

**Result overlay** shows: correct/incorrect per rank, mini sodium/satFat/sugar bars per combo, streak counter, "Play Again" button.

**Streak persists** via `localStorage` (`food-sim-showdown-v1`): `{ streak, bestStreak, totalPlayed, totalCorrect3 }`

---

## Key Architecture

### JS (`food-simulator.js`) — single IIFE `'use strict'`

**State object:**
```js
state = {
  tray: { breakfast: Map, lunch: Map, dinner: Map, snack: Map },
  activeSlot, activeCategory, eduOpen, resetPending, resetTimer,
  showdown: {
    meals, correctOrder, userRanking[3], phase,  // runtime (not persisted)
    streak, bestStreak, totalPlayed, totalCorrect3  // persisted
  }
}
```

**Main functions:**
- `render()` → orchestrates all UI updates
- `renderSlotTabs()`, `renderCategoryPills()`, `renderMealGrid()`, `renderTray()`, `renderSummary()`, `renderBar()`, `renderEducation()`
- `computeHealthScore(main, drink)` → health score number
- `generateShowdown()` → Fisher-Yates shuffle, pick 3 mains + 3 drinks, compute correctOrder
- `renderShowdown()` → rebuilds the 3 combo cards + rank buttons
- `onRankSelect(cardIdx, rank)` → mutual exclusion logic, calls renderShowdown()
- `onSubmitShowdown()` → scores, updates streak, calls renderShowdownResult()
- `renderShowdownResult(score)` → fills result overlay innerHTML
- `renderShowdownIdleState()` → builds #sdSection skeleton, wires events (called once)
- `initShowdown()` → loadShowdownState() + renderShowdownIdleState()

**Event delegation pattern** (no per-element listeners):
```js
containerEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-card][data-rank]');
  if (btn) onRankSelect(Number(btn.dataset.card), Number(btn.dataset.rank));
});
```

### CSS (`style.css`)
- Brand variables in `:root` (`--blue`, `--blue-light`, `--gray-bg`, `--white`, `--radius`, `--shadow`, `--text`, `--text-muted`)
- `.food-*` prefix for tracker, `.sd-*` prefix for showdown
- Mobile-first, 2-col meal grid, horizontal scroll tabs/pills with `scrollbar-width: none`
- Key reusable: `.card`, `.btn`, `.btn-primary/success/secondary`, `.overlay`, `.overlay-box`, `.hidden`

### HTML (`index.html`)
- Paths are **relative** (`css/style.css`, `js/food-simulator.js`) — no server path prefix
- No back-link (standalone, no lobby)
- Key element IDs: `foodSlotTabs`, `foodCategoryRow`, `foodMealGrid`, `foodTray`, `foodCalHero`, `foodSummaryBars`, `foodEduToggle`, `foodEduArrow`, `foodEduBody`, `foodResetBtn`, `sdSection`, `sdResultOverlay`, `sdResultBox`

---

## What Still Needs Work / Possible Next Steps

1. **Test the Meal Showdown in browser** — verify rank buttons work, result overlay shows correctly, Play Again generates new combos, streak persists on refresh
2. **Add a "How to use" onboarding** — first-time tooltip or banner explaining the two features
3. **Snacks & Sides as drink alternatives** — currently only `Drinks & Desserts` category used for the showdown drink slot; could add snacks as an option
4. **Add more meals** — currently 48 dishes; can extend by adding objects to the `MEALS` array (same schema)
5. **MOH gender/age toggle** — let user pick male/female/elderly to adjust daily guidelines (MOH has different targets per demographic)
6. **Share / export** — generate a shareable summary image or text of the day's meals
7. **Add a `README.md`** — document the project for future reference

---

## Verification Checklist for Next Session

- [ ] Open `index.html` in browser (or `python3 -m http.server 3001`)
- [ ] Add Char Kway Teow + Laksa → sodium bar should go red
- [ ] Add Milo Dinosaur → sugar bar should go amber/red
- [ ] Switch to Lunch tab, add a different meal → slot tab badge updates
- [ ] Tap "Nutrition Tips & Insights" → collapses/expands correctly
- [ ] Refresh page → tray persists
- [ ] Tap "Clear All" once → button shows "Tap again to clear"; tap again → tray clears
- [ ] Scroll down to "⚔️ Meal Showdown" section → tap "New Showdown"
- [ ] 3 combo cards appear with main + drink emojis
- [ ] Assign 🥇🥈🥉 to all 3 cards → "Submit Ranking" button becomes active
- [ ] Submit → result overlay appears with ✅/❌ per row and mini bars
- [ ] Tap "Play Again" → new combos generated
- [ ] Get a perfect score → streak counter increments; refresh page → streak persists

---

## Relationship to caritahub-games
The food simulator was originally built inside `caritahub-games/public/` but has been moved to its own standalone project. The `caritahub-games` repo still has the card link on its lobby `index.html` pointing to `/food-simulator.html` — this is now broken and can be removed if desired.

Files that were added to caritahub-games that are now superseded:
- `caritahub-games/public/food-simulator.html` → superseded by `/Food-Simulator/index.html`
- `caritahub-games/public/js/food-simulator.js` → superseded (never actually written to disk)
- `caritahub-games/public/css/style.css` → food-* and sd-* sections added but now duplicated in standalone

The caritahub-games lobby card (`public/index.html` lines 90–100) can be removed.
