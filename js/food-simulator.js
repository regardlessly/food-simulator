'use strict';
(function () {

  // ── 1. DATA ───────────────────────────────────────────────────────────────

  const MEALS = [
    // Rice & Noodles
    { id: 'chicken-rice',     name: 'Hainanese Chicken Rice',       category: 'Rice & Noodles',    emoji: '🍚', cal: 607, carbs: 74, protein: 32, fat: 20, satFat:  4, sodium: 1050, sugar:  3, serving: '1 plate (~450g)' },
    { id: 'char-kway-teow',   name: 'Char Kway Teow',               category: 'Rice & Noodles',    emoji: '🍜', cal: 743, carbs: 89, protein: 26, fat: 30, satFat: 10, sodium: 1680, sugar:  6, serving: '1 plate (~400g)' },
    { id: 'laksa',            name: 'Laksa (Katong)',                category: 'Rice & Noodles',    emoji: '🍲', cal: 590, carbs: 60, protein: 24, fat: 27, satFat: 14, sodium: 1490, sugar:  5, serving: '1 bowl (~500g)' },
    { id: 'nasi-lemak',       name: 'Nasi Lemak',                   category: 'Rice & Noodles',    emoji: '🍛', cal: 494, carbs: 55, protein: 18, fat: 22, satFat: 10, sodium:  960, sugar:  4, serving: '1 set (~380g)' },
    { id: 'wanton-mee-dry',   name: 'Wanton Mee (Dry)',             category: 'Rice & Noodles',    emoji: '🍝', cal: 508, carbs: 68, protein: 22, fat: 15, satFat:  4, sodium: 1320, sugar:  7, serving: '1 plate (~350g)' },
    { id: 'wanton-mee-soup',  name: 'Wanton Mee (Soup)',            category: 'Rice & Noodles',    emoji: '🍜', cal: 430, carbs: 60, protein: 20, fat: 11, satFat:  3, sodium: 1450, sugar:  4, serving: '1 bowl (~400g)' },
    { id: 'fried-rice',       name: 'Egg Fried Rice',               category: 'Rice & Noodles',    emoji: '🍳', cal: 625, carbs: 80, protein: 18, fat: 24, satFat:  5, sodium: 1240, sugar:  2, serving: '1 plate (~400g)' },
    { id: 'bak-chor-mee',     name: 'Bak Chor Mee (Dry)',           category: 'Rice & Noodles',    emoji: '🍜', cal: 520, carbs: 65, protein: 24, fat: 17, satFat:  4, sodium: 1350, sugar:  5, serving: '1 plate (~350g)' },
    { id: 'hokkien-mee',      name: 'Hokkien Mee',                  category: 'Rice & Noodles',    emoji: '🦐', cal: 670, carbs: 82, protein: 28, fat: 25, satFat:  6, sodium: 1580, sugar:  4, serving: '1 plate (~400g)' },
    { id: 'mee-rebus',        name: 'Mee Rebus',                    category: 'Rice & Noodles',    emoji: '🍜', cal: 498, carbs: 72, protein: 20, fat: 14, satFat:  4, sodium: 1100, sugar: 10, serving: '1 plate (~400g)' },
    { id: 'mee-goreng',       name: 'Mee Goreng (Malay)',           category: 'Rice & Noodles',    emoji: '🍜', cal: 660, carbs: 85, protein: 22, fat: 26, satFat:  6, sodium: 1500, sugar:  8, serving: '1 plate (~400g)' },
    { id: 'prawn-noodles',    name: 'Prawn Noodles (Soup)',         category: 'Rice & Noodles',    emoji: '🦐', cal: 440, carbs: 52, protein: 26, fat: 12, satFat:  3, sodium: 1620, sugar:  2, serving: '1 bowl (~500g)' },
    { id: 'lor-mee',          name: 'Lor Mee',                      category: 'Rice & Noodles',    emoji: '🍜', cal: 510, carbs: 70, protein: 22, fat: 16, satFat:  4, sodium: 1400, sugar:  6, serving: '1 bowl (~450g)' },
    { id: 'economy-rice',     name: 'Economy Rice (2 veg, 1 meat)', category: 'Rice & Noodles',    emoji: '🍚', cal: 580, carbs: 72, protein: 22, fat: 23, satFat:  6, sodium: 1100, sugar:  3, serving: '1 plate (~400g)' },
    { id: 'mixed-veg-rice',   name: 'Mixed Veg Rice (3 veg)',       category: 'Rice & Noodles',    emoji: '🥦', cal: 460, carbs: 75, protein: 14, fat: 10, satFat:  2, sodium:  760, sugar:  3, serving: '1 plate (~400g)' },

    // Bread & Indian
    { id: 'roti-prata-plain', name: 'Roti Prata (Plain, 2 pcs)',    category: 'Bread & Indian',    emoji: '🫓', cal: 408, carbs: 52, protein: 10, fat: 18, satFat:  9, sodium:  580, sugar:  3, serving: '2 pieces + curry' },
    { id: 'roti-prata-egg',   name: 'Roti Prata (Egg, 1 pc)',       category: 'Bread & Indian',    emoji: '🫓', cal: 310, carbs: 34, protein: 10, fat: 15, satFat:  8, sodium:  520, sugar:  2, serving: '1 piece + curry' },
    { id: 'thosai',           name: 'Thosai (Plain)',               category: 'Bread & Indian',    emoji: '🥞', cal: 210, carbs: 38, protein:  6, fat:  4, satFat:  1, sodium:  340, sugar:  1, serving: '1 piece (~120g)' },
    { id: 'naan',             name: 'Naan with Curry',              category: 'Bread & Indian',    emoji: '🫓', cal: 490, carbs: 65, protein: 16, fat: 18, satFat:  6, sodium:  820, sugar:  5, serving: '1 naan + curry' },
    { id: 'murtabak',         name: 'Murtabak (Mutton)',            category: 'Bread & Indian',    emoji: '🥙', cal: 620, carbs: 58, protein: 28, fat: 29, satFat: 12, sodium: 1060, sugar:  4, serving: '1 piece (~300g)' },
    { id: 'briyani-chicken',  name: 'Chicken Briyani',              category: 'Bread & Indian',    emoji: '🍛', cal: 710, carbs: 82, protein: 34, fat: 27, satFat:  8, sodium: 1300, sugar:  5, serving: '1 plate (~500g)' },

    // Soups & Porridge
    { id: 'bak-kut-teh',      name: 'Bak Kut Teh',                 category: 'Soups & Porridge',  emoji: '🍖', cal: 420, carbs: 12, protein: 32, fat: 26, satFat: 10, sodium: 1350, sugar:  1, serving: '1 bowl ribs + broth' },
    { id: 'fish-ball-soup',   name: 'Fish Ball Soup Noodles',       category: 'Soups & Porridge',  emoji: '🐟', cal: 370, carbs: 52, protein: 22, fat:  6, satFat:  1, sodium: 1280, sugar:  2, serving: '1 bowl (~450g)' },
    { id: 'yong-tau-foo',     name: 'Yong Tau Foo (Soup, 5 pcs)',   category: 'Soups & Porridge',  emoji: '🥟', cal: 310, carbs: 38, protein: 20, fat:  9, satFat:  2, sodium:  980, sugar:  3, serving: '5 pieces + noodles' },
    { id: 'congee',           name: 'Congee (w/ accompaniments)',   category: 'Soups & Porridge',  emoji: '🥣', cal: 290, carbs: 48, protein: 14, fat:  5, satFat:  1, sodium:  900, sugar:  1, serving: '1 bowl (~400g)' },
    { id: 'sup-tulang',       name: 'Sup Tulang (Mutton Bone Soup)',category: 'Soups & Porridge',  emoji: '🦴', cal: 380, carbs:  8, protein: 28, fat: 24, satFat: 11, sodium: 1420, sugar:  1, serving: '1 bowl (~400g)' },
    { id: 'satay-bee-hoon',   name: 'Satay Bee Hoon',               category: 'Soups & Porridge',  emoji: '🍢', cal: 545, carbs: 68, protein: 22, fat: 19, satFat:  6, sodium: 1050, sugar:  8, serving: '1 plate (~380g)' },

    // Snacks & Sides
    { id: 'satay',            name: 'Satay (6 sticks, Chicken)',    category: 'Snacks & Sides',    emoji: '🍢', cal: 348, carbs: 18, protein: 30, fat: 16, satFat:  5, sodium:  720, sugar: 12, serving: '6 sticks + peanut sauce' },
    { id: 'popiah',           name: 'Popiah (Fresh, 1 roll)',       category: 'Snacks & Sides',    emoji: '🌯', cal: 185, carbs: 26, protein:  8, fat:  5, satFat:  1, sodium:  420, sugar:  5, serving: '1 roll (~130g)' },
    { id: 'spring-roll',      name: 'Spring Roll (Fried, 2 pcs)',   category: 'Snacks & Sides',    emoji: '🥢', cal: 280, carbs: 28, protein:  8, fat: 15, satFat:  5, sodium:  480, sugar:  2, serving: '2 pieces (~120g)' },
    { id: 'otak-otak',        name: 'Otak Otak (2 pcs)',            category: 'Snacks & Sides',    emoji: '🐠', cal: 160, carbs:  8, protein: 14, fat:  8, satFat:  3, sodium:  540, sugar:  2, serving: '2 pieces (~80g)' },
    { id: 'curry-puff',       name: 'Curry Puff',                   category: 'Snacks & Sides',    emoji: '🥐', cal: 260, carbs: 30, protein:  7, fat: 12, satFat:  5, sodium:  380, sugar:  2, serving: '1 piece (~100g)' },
    { id: 'tau-huay',         name: 'Tau Huay (Soybean Curd)',      category: 'Snacks & Sides',    emoji: '🍮', cal: 110, carbs: 18, protein:  6, fat:  2, satFat:  0, sodium:   20, sugar: 14, serving: '1 bowl (~250g)' },
    { id: 'goreng-pisang',    name: 'Goreng Pisang (3 pcs)',        category: 'Snacks & Sides',    emoji: '🍌', cal: 330, carbs: 52, protein:  3, fat: 12, satFat:  5, sodium:  130, sugar: 24, serving: '3 pieces (~150g)' },
    { id: 'putu-piring',      name: 'Putu Piring (4 pcs)',          category: 'Snacks & Sides',    emoji: '🍡', cal: 240, carbs: 48, protein:  4, fat:  4, satFat:  2, sodium:  160, sugar: 18, serving: '4 pieces (~120g)' },
    { id: 'kueh-lapis',       name: 'Kueh Lapis (2 slices)',        category: 'Snacks & Sides',    emoji: '🎂', cal: 280, carbs: 46, protein:  4, fat:  9, satFat:  5, sodium:  140, sugar: 28, serving: '2 slices (~100g)' },

    // Drinks & Desserts
    { id: 'teh-tarik',        name: 'Teh Tarik (Medium)',           category: 'Drinks & Desserts', emoji: '🧋', cal: 160, carbs: 28, protein:  4, fat:  4, satFat:  2, sodium:   60, sugar: 26, serving: '1 cup (~300ml)' },
    { id: 'kopi-o',           name: 'Kopi-O (Black, Sweetened)',    category: 'Drinks & Desserts', emoji: '☕', cal:  80, carbs: 18, protein:  1, fat:  0, satFat:  0, sodium:   20, sugar: 17, serving: '1 cup (~250ml)' },
    { id: 'kopi',             name: 'Kopi (with Evap. Milk)',       category: 'Drinks & Desserts', emoji: '☕', cal: 130, carbs: 20, protein:  3, fat:  4, satFat:  2, sodium:   50, sugar: 18, serving: '1 cup (~250ml)' },
    { id: 'milo-dinosaur',    name: 'Milo Dinosaur',                category: 'Drinks & Desserts', emoji: '🥛', cal: 350, carbs: 60, protein:  8, fat:  9, satFat:  5, sodium:  140, sugar: 52, serving: '1 cup (~400ml)' },
    { id: 'bandung',          name: 'Bandung (Rose Syrup Milk)',    category: 'Drinks & Desserts', emoji: '🌸', cal: 190, carbs: 38, protein:  4, fat:  3, satFat:  2, sodium:   70, sugar: 36, serving: '1 cup (~350ml)' },
    { id: 'ice-kachang',      name: 'Ice Kachang',                  category: 'Drinks & Desserts', emoji: '🍧', cal: 260, carbs: 60, protein:  4, fat:  2, satFat:  1, sodium:   80, sugar: 54, serving: '1 bowl (~400g)' },
    { id: 'chendol',          name: 'Chendol',                      category: 'Drinks & Desserts', emoji: '🍨', cal: 290, carbs: 55, protein:  3, fat:  8, satFat:  6, sodium:   60, sugar: 48, serving: '1 bowl (~400g)' },
    { id: 'sugarcane-juice',  name: 'Sugarcane Juice',              category: 'Drinks & Desserts', emoji: '🌿', cal: 110, carbs: 27, protein:  0, fat:  0, satFat:  0, sodium:   10, sugar: 26, serving: '1 cup (~300ml)' },
  ];

  const MOH = {
    cal:     { value: 2000, unit: 'kcal', label: 'Calories',        note: 'HPB average adult reference' },
    carbs:   { value: 288,  unit: 'g',    label: 'Carbohydrates',   note: '55–60% of total energy' },
    protein: { value: 55,   unit: 'g',    label: 'Protein',         note: '~0.8g per kg body weight' },
    fat:     { value: 67,   unit: 'g',    label: 'Total Fat',       note: '≤30% of total energy' },
    satFat:  { value: 22,   unit: 'g',    label: 'Saturated Fat',   note: '≤10% of total energy' },
    sodium:  { value: 2000, unit: 'mg',   label: 'Sodium',          note: 'HPB: ≤2000 mg/day (5g salt)' },
    sugar:   { value: 50,   unit: 'g',    label: 'Free Sugar',      note: 'WHO: ≤10% of total energy' },
  };

  const NUTRIENTS = ['cal', 'carbs', 'protein', 'fat', 'satFat', 'sodium', 'sugar'];

  const CATEGORIES = ['All', 'Rice & Noodles', 'Bread & Indian', 'Soups & Porridge', 'Snacks & Sides', 'Drinks & Desserts'];

  const CAT_IMG_CLASS = {
    'Rice & Noodles':   'food-img-rice',
    'Bread & Indian':   'food-img-bread',
    'Soups & Porridge': 'food-img-soup',
    'Snacks & Sides':   'food-img-snack',
    'Drinks & Desserts':'food-img-drink',
  };

  const SLOTS = [
    { id: 'breakfast', label: 'Breakfast', emoji: '🌅' },
    { id: 'lunch',     label: 'Lunch',     emoji: '☀️' },
    { id: 'dinner',    label: 'Dinner',    emoji: '🌙' },
    { id: 'snack',     label: 'Snacks',    emoji: '🍪' },
  ];

  const EDU_TIPS = {
    sodium:  { icon: '🧂', title: 'High Sodium Alert',     text: 'Singaporeans consume an average of 3,600 mg sodium daily — nearly double the HPB recommendation. Hawker soups and sauces are key contributors. Ask for less sauce or opt for soups with reduced sodium.' },
    satFat:  { icon: '🥥', title: 'Saturated Fat Watch',   text: 'Coconut milk (santan) used in laksa, nasi lemak, and kueh is high in saturated fat. The HPB recommends ≤10% of energy from saturated fat to reduce cardiovascular risk.' },
    sugar:   { icon: '🧃', title: 'Hidden Sugar Warning',  text: 'Sweetened drinks like Milo Dinosaur, teh tarik, and ice kachang can exceed your daily sugar limit in a single cup. Choose "siu dai" (less sweet) when ordering drinks.' },
    cal:     { icon: '⚡', title: 'Calorie Overflow',       text: 'A typical Singapore hawker meal day can easily reach 2,500–3,000 kcal. Being mindful of portion sizes and reducing fried foods helps maintain a healthy weight.' },
    fat:     { icon: '🍳', title: 'Total Fat Intake',      text: 'Fried dishes like char kway teow, goreng pisang, and mee goreng contribute significant fat. Balance with steamed or soup-based options like yong tau foo or congee.' },
    carbs:   { icon: '🌾', title: 'Carbohydrate Intake',   text: 'Most hawker staples are carbohydrate-rich. Choosing smaller portions of rice or noodles, or mixed veg rice, can help manage overall carb intake.' },
    protein: { icon: '💪', title: 'Protein Intake',        text: 'Good news — many hawker dishes provide adequate protein. Chicken, fish, and beancurd dishes are especially protein-rich relative to their calorie content.' },
  };

  const STORAGE_KEY    = 'food-sim-tray-v1';
  const SD_STORAGE_KEY = 'food-sim-showdown-v1';
  const MAIN_CATEGORIES = ['Rice & Noodles', 'Bread & Indian', 'Soups & Porridge'];

  // ── 2. STATE ──────────────────────────────────────────────────────────────

  const state = {
    tray: {
      breakfast: new Map(),
      lunch:     new Map(),
      dinner:    new Map(),
      snack:     new Map(),
    },
    activeSlot:     'breakfast',
    activeCategory: 'All',
    eduOpen:        false,
    resetPending:   false,
    resetTimer:     null,

    // Meal Showdown
    showdown: {
      meals:         [],
      correctOrder:  [],
      userRanking:   [null, null, null],
      phase:         'idle',
      streak:        0,
      bestStreak:    0,
      totalPlayed:   0,
      totalCorrect3: 0,
    },
  };

  // ── 3. COMPUTED ───────────────────────────────────────────────────────────

  function computeTotals() {
    const totals = { cal: 0, carbs: 0, protein: 0, fat: 0, satFat: 0, sodium: 0, sugar: 0 };
    for (const items of Object.values(state.tray)) {
      for (const [mealId, qty] of items) {
        const meal = MEALS.find(m => m.id === mealId);
        if (!meal) continue;
        for (const n of NUTRIENTS) totals[n] += meal[n] * qty;
      }
    }
    return totals;
  }

  function computeSlotCount(slot) {
    let count = 0;
    for (const qty of state.tray[slot].values()) count += qty;
    return count;
  }

  function computeSlotCal(slot) {
    let cal = 0;
    for (const [mealId, qty] of state.tray[slot]) {
      const meal = MEALS.find(m => m.id === mealId);
      if (meal) cal += meal.cal * qty;
    }
    return cal;
  }

  function getMealQty(mealId, slot) {
    return state.tray[slot].get(mealId) || 0;
  }

  function getFilteredMeals() {
    if (state.activeCategory === 'All') return MEALS;
    return MEALS.filter(m => m.category === state.activeCategory);
  }

  function hasTrayItems() {
    for (const items of Object.values(state.tray)) {
      if (items.size > 0) return true;
    }
    return false;
  }

  // ── 4. PERSISTENCE ───────────────────────────────────────────────────────

  function saveState() {
    const serialised = {};
    for (const [slot, map] of Object.entries(state.tray)) {
      if (map.size > 0) serialised[slot] = Object.fromEntries(map);
    }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(serialised)); } catch (_) {}
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) return;
      for (const [slot, obj] of Object.entries(raw)) {
        if (state.tray[slot]) {
          state.tray[slot] = new Map(Object.entries(obj).map(([k, v]) => [k, Number(v)]));
        }
      }
    } catch (_) {}
  }

  // ── 5. DOM REFS ───────────────────────────────────────────────────────────

  const slotTabsEl    = document.getElementById('foodSlotTabs');
  const categoryRowEl = document.getElementById('foodCategoryRow');
  const mealGridEl    = document.getElementById('foodMealGrid');
  const trayEl        = document.getElementById('foodTray');
  const calHeroEl     = document.getElementById('foodCalHero');
  const summaryBarsEl = document.getElementById('foodSummaryBars');
  const eduToggleEl   = document.getElementById('foodEduToggle');
  const eduArrowEl    = document.getElementById('foodEduArrow');
  const eduBodyEl     = document.getElementById('foodEduBody');
  const resetBtnEl    = document.getElementById('foodResetBtn');

  // ── 6. RENDER ─────────────────────────────────────────────────────────────

  function render() {
    renderSlotTabs();
    renderMealGrid();
    renderTray();
    renderSummary();
    if (state.eduOpen) renderEducation();
  }

  function renderSlotTabs() {
    slotTabsEl.innerHTML = SLOTS.map(s => {
      const count = computeSlotCount(s.id);
      const cal   = computeSlotCal(s.id);
      const isActive = s.id === state.activeSlot;
      return `
        <button class="food-slot-tab${isActive ? ' active' : ''}" data-slot="${s.id}">
          <span class="food-slot-tab-emoji">${s.emoji}</span>
          <span class="food-slot-tab-label">${s.label}</span>
          <span class="food-slot-tab-count">${count > 0 ? count + ' item' + (count > 1 ? 's' : '') : '—'}</span>
          ${cal > 0 ? `<span class="food-slot-tab-cal">${cal} kcal</span>` : ''}
        </button>`;
    }).join('');
  }

  function renderCategoryPills() {
    categoryRowEl.innerHTML = CATEGORIES.map(cat => {
      const isActive = cat === state.activeCategory;
      return `<button class="food-cat-pill${isActive ? ' active' : ''}" data-cat="${cat}">${cat}</button>`;
    }).join('');
  }

  function renderMealGrid() {
    const meals = getFilteredMeals();
    if (meals.length === 0) {
      mealGridEl.innerHTML = '<div class="food-tray-empty">No items in this category.</div>';
      return;
    }
    mealGridEl.innerHTML = meals.map(meal => {
      const qty = getMealQty(meal.id, state.activeSlot);
      const isSelected = qty > 0;
      const imgClass = CAT_IMG_CLASS[meal.category] || '';
      return `
        <div class="food-meal-card${isSelected ? ' food-meal-selected' : ''}">
          <div class="food-meal-img ${imgClass}">
            <img src="images/${meal.id}.png" alt="${meal.name}" onerror="this.classList.add('food-img-error')">
            <span class="food-meal-emoji">${meal.emoji}</span>
            <span class="food-meal-cal-badge">${meal.cal} kcal</span>
          </div>
          <div class="food-meal-body">
            <div class="food-meal-name">${meal.name}</div>
            <div class="food-meal-serving">${meal.serving}</div>
            <div class="food-qty-row">
              <button class="food-qty-btn" data-sub="${meal.id}" aria-label="Remove one ${meal.name}">−</button>
              <span class="food-qty-num">${qty || '0'}</span>
              <button class="food-qty-btn food-qty-add" data-add="${meal.id}" aria-label="Add ${meal.name}">+</button>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  function renderTray() {
    if (!hasTrayItems()) {
      trayEl.innerHTML = '<div class="food-tray-empty">No meals added yet. Select a meal slot above and tap + to add dishes.</div>';
      return;
    }
    let html = '';
    let totalCal = 0;
    for (const slot of SLOTS) {
      const items = state.tray[slot.id];
      if (items.size === 0) continue;
      html += `<div class="food-tray-slot-label">${slot.emoji} ${slot.label}</div>`;
      for (const [mealId, qty] of items) {
        const meal = MEALS.find(m => m.id === mealId);
        if (!meal) continue;
        const itemCal = meal.cal * qty;
        totalCal += itemCal;
        html += `
          <div class="food-tray-item">
            <span class="food-tray-item-emoji">${meal.emoji}</span>
            <span class="food-tray-item-name">${meal.name}</span>
            <span class="food-tray-item-qty">×${qty}</span>
            <span class="food-tray-item-cal">${itemCal} kcal</span>
            <button class="food-tray-remove" data-tray-remove="${mealId}" data-slot="${slot.id}" aria-label="Remove ${meal.name}">✕</button>
          </div>`;
      }
    }
    html += `
      <div class="food-tray-total">
        <span class="food-tray-total-label">Total</span>
        <span class="food-tray-total-val">${totalCal} kcal</span>
      </div>`;
    trayEl.innerHTML = html;
  }

  function renderSummary() {
    const totals = computeTotals();
    calHeroEl.textContent = Math.round(totals.cal).toLocaleString();
    summaryBarsEl.innerHTML = NUTRIENTS.map(n => renderBar(n, totals)).join('');
  }

  function renderBar(nutrient, totals) {
    const guideline = MOH[nutrient].value;
    const current   = Math.round(totals[nutrient]);
    const rawPct    = guideline > 0 ? (current / guideline) * 100 : 0;
    const fillPct   = Math.min(rawPct, 100);

    let barClass = 'food-bar-ok', valClass = '', statusClass = 'food-status-ok', statusText = '';
    if (rawPct >= 100) {
      barClass = 'food-bar-over'; valClass = 'food-values-over'; statusClass = 'food-status-over';
      statusText = rawPct >= 130 ? `${Math.round(rawPct - 100)}% over daily limit` : 'Over daily limit';
    } else if (rawPct >= 75) {
      barClass = 'food-bar-warn'; valClass = 'food-values-warn'; statusClass = 'food-status-warn';
      statusText = 'Approaching daily limit';
    } else if (rawPct > 0) {
      statusText = 'Within limit';
    }

    return `
      <div class="food-nutrient-row">
        <div class="food-nutrient-header">
          <span class="food-nutrient-label">${MOH[nutrient].label}</span>
          <span class="food-nutrient-values ${valClass}">${current.toLocaleString()} / ${guideline.toLocaleString()} ${MOH[nutrient].unit}</span>
        </div>
        <div class="food-bar-track">
          <div class="food-bar-fill ${barClass}" style="width:${fillPct}%"></div>
          ${rawPct > 100 ? '<div class="food-bar-overflow-marker"></div>' : ''}
        </div>
        ${statusText ? `<div class="food-bar-status ${statusClass}">${statusText}</div>` : ''}
      </div>`;
  }

  function renderEducation() {
    const totals = computeTotals();
    let html = '';
    const overNutrients = NUTRIENTS.filter(n => (totals[n] / MOH[n].value) * 100 >= 90);

    if (overNutrients.length === 0 && !hasTrayItems()) {
      html = '<div class="food-edu-tip food-edu-tip-ok"><span class="food-edu-tip-icon">✅</span><span>Add some meals to see personalised nutrition tips.</span></div>';
    } else if (overNutrients.length === 0) {
      html = '<div class="food-edu-tip food-edu-tip-ok"><span class="food-edu-tip-icon">✅</span><span>Great balance! All nutrients are within recommended daily limits.</span></div>';
    } else {
      overNutrients.forEach(n => {
        const pct = Math.round((totals[n] / MOH[n].value) * 100);
        const tip = EDU_TIPS[n];
        const tipClass = pct >= 100 ? 'food-edu-tip-over' : 'food-edu-tip-warn';
        html += `<div class="food-edu-tip ${tipClass}"><span class="food-edu-tip-icon">${tip.icon}</span><span><strong>${tip.title}</strong> (${pct}% of daily limit)<br>${tip.text}</span></div>`;
      });
    }

    let highSodiumMeal = null, highSodiumVal = 0;
    for (const items of Object.values(state.tray)) {
      for (const [mealId] of items) {
        const meal = MEALS.find(m => m.id === mealId);
        if (meal && meal.sodium > highSodiumVal) { highSodiumVal = meal.sodium; highSodiumMeal = meal; }
      }
    }
    if (highSodiumMeal && highSodiumMeal.sodium >= 1000) {
      html += `<div class="food-edu-tip"><span class="food-edu-tip-icon">🧂</span><span>Did you know? <strong>${highSodiumMeal.name}</strong> has ${highSodiumMeal.sodium} mg sodium — that's ${Math.round((highSodiumMeal.sodium / 2000) * 100)}% of your daily limit in one dish.</span></div>`;
    }

    html += `<div class="food-moh-note">Source: Singapore Health Promotion Board (HPB) / Ministry of Health (MOH). Nutritional data is approximate and based on typical hawker serving sizes.</div>`;
    eduBodyEl.innerHTML = html;
  }

  // ── 7. EVENT HANDLERS ─────────────────────────────────────────────────────

  function onAddMeal(mealId) {
    const slot = state.tray[state.activeSlot];
    slot.set(mealId, (slot.get(mealId) || 0) + 1);
    saveState(); render();
  }

  function onRemoveMeal(mealId) {
    const slot = state.tray[state.activeSlot];
    const current = slot.get(mealId) || 0;
    if (current <= 1) slot.delete(mealId); else slot.set(mealId, current - 1);
    saveState(); render();
  }

  function onRemoveTrayItem(mealId, slotId) {
    state.tray[slotId].delete(mealId);
    saveState(); render();
  }

  function onReset() {
    if (state.resetPending) {
      clearTimeout(state.resetTimer);
      state.resetPending = false;
      resetBtnEl.textContent = 'Clear All';
      for (const map of Object.values(state.tray)) map.clear();
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      render();
    } else {
      state.resetPending = true;
      resetBtnEl.textContent = 'Tap again to clear';
      state.resetTimer = setTimeout(() => {
        state.resetPending = false;
        resetBtnEl.textContent = 'Clear All';
      }, 3000);
    }
  }

  function onToggleEducation() {
    state.eduOpen = !state.eduOpen;
    eduArrowEl.textContent = state.eduOpen ? '▼' : '▶';
    if (state.eduOpen) { eduBodyEl.classList.remove('hidden'); renderEducation(); }
    else               { eduBodyEl.classList.add('hidden'); }
  }

  // ── 8. EVENT WIRING ───────────────────────────────────────────────────────

  slotTabsEl.addEventListener('click', e => {
    const tab = e.target.closest('[data-slot]');
    if (tab) { state.activeSlot = tab.dataset.slot; render(); }
  });

  categoryRowEl.addEventListener('click', e => {
    const pill = e.target.closest('[data-cat]');
    if (pill) { state.activeCategory = pill.dataset.cat; renderCategoryPills(); renderMealGrid(); }
  });

  mealGridEl.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    const subBtn = e.target.closest('[data-sub]');
    if (addBtn) onAddMeal(addBtn.dataset.add);
    else if (subBtn) onRemoveMeal(subBtn.dataset.sub);
  });

  trayEl.addEventListener('click', e => {
    const removeBtn = e.target.closest('[data-tray-remove]');
    if (removeBtn) onRemoveTrayItem(removeBtn.dataset.trayRemove, removeBtn.dataset.slot);
  });

  eduToggleEl.addEventListener('click', onToggleEducation);
  resetBtnEl.addEventListener('click', onReset);

  // ── MEAL SHOWDOWN ─────────────────────────────────────────────────────────

  function saveShowdownState() {
    try {
      localStorage.setItem(SD_STORAGE_KEY, JSON.stringify({
        streak: state.showdown.streak, bestStreak: state.showdown.bestStreak,
        totalPlayed: state.showdown.totalPlayed, totalCorrect3: state.showdown.totalCorrect3,
      }));
    } catch (_) {}
  }

  function loadShowdownState() {
    try {
      const raw = JSON.parse(localStorage.getItem(SD_STORAGE_KEY) || 'null');
      if (!raw) return;
      state.showdown.streak        = Number(raw.streak)        || 0;
      state.showdown.bestStreak    = Number(raw.bestStreak)    || 0;
      state.showdown.totalPlayed   = Number(raw.totalPlayed)   || 0;
      state.showdown.totalCorrect3 = Number(raw.totalCorrect3) || 0;
    } catch (_) {}
  }

  function computeHealthScore(main, drink) {
    const na  = main.sodium + drink.sodium;
    const sf  = main.satFat + drink.satFat;
    const sug = main.sugar  + drink.sugar;
    const cal = main.cal    + drink.cal;
    return (na / 2000) * 0.40
         + (sf / 22)   * 0.30
         + (sug / 50)  * 0.20
         + (Math.abs(cal - 600) / 600) * 0.10;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function generateShowdown() {
    const mainsPool  = MEALS.filter(m => MAIN_CATEGORIES.includes(m.category));
    const drinksPool = MEALS.filter(m => m.category === 'Drinks & Desserts');
    const mains  = shuffle(mainsPool).slice(0, 3);
    const drinks = shuffle(drinksPool).slice(0, 3);
    const meals  = mains.map((main, i) => ({
      main, drink: drinks[i],
      score: computeHealthScore(main, drinks[i]),
      combinedCal: main.cal + drinks[i].cal,
    }));
    const sorted = meals.slice().sort((a, b) => a.score - b.score);
    state.showdown.meals        = meals;
    state.showdown.correctOrder = sorted.map(m => meals.indexOf(m));
    state.showdown.userRanking  = [null, null, null];
    state.showdown.phase        = 'ranking';
  }

  function isRankingComplete() {
    return state.showdown.userRanking.every(v => v !== null);
  }

  function onRankSelect(cardIdx, rank) {
    const rankIdx = rank - 1;
    const r = state.showdown.userRanking;
    if (r[rankIdx] === cardIdx) { r[rankIdx] = null; renderShowdown(); return; }
    for (let i = 0; i < 3; i++) if (r[i] === cardIdx) r[i] = null;
    r[rankIdx] = cardIdx;
    renderShowdown();
  }

  function renderShowdown() {
    const { meals, userRanking } = state.showdown;
    const comboRowEl  = document.getElementById('sdComboRow');
    const submitBtnEl = document.getElementById('sdSubmitBtn');
    const streakEl    = document.getElementById('sdStreakInline');
    if (!comboRowEl) return;

    comboRowEl.innerHTML = meals.map((meal, cardIdx) => {
      const isRanked = userRanking.indexOf(cardIdx) !== -1;
      const btn1 = userRanking[0] === cardIdx;
      const btn2 = userRanking[1] === cardIdx;
      const btn3 = userRanking[2] === cardIdx;
      return `
        <div class="sd-combo-card${isRanked ? ' sd-ranked' : ''}">
          <div class="sd-combo-img">
            <div class="sd-combo-img-main">
              <img src="images/${meal.main.id}.png" alt="${meal.main.name}" onerror="this.classList.add('food-img-error')">
              <span class="sd-emoji-fb">${meal.main.emoji}</span>
              <span class="sd-combo-cal">${meal.combinedCal} kcal</span>
            </div>
            <div class="sd-combo-img-drink">
              <img src="images/${meal.drink.id}.png" alt="${meal.drink.name}" onerror="this.classList.add('food-img-error')">
              <span class="sd-emoji-fb">${meal.drink.emoji}</span>
            </div>
          </div>
          <div class="sd-combo-body">
            <div class="sd-combo-names">
              ${meal.main.name}
              <span class="sd-drink-name">+ ${meal.drink.name}</span>
            </div>
            <div class="sd-rank-btns">
              <button class="sd-rank-btn${btn1 ? ' active' : ''}" data-card="${cardIdx}" data-rank="1"><span class="sd-medal">🥇</span><span class="sd-rank-num">1st</span></button>
              <button class="sd-rank-btn${btn2 ? ' active' : ''}" data-card="${cardIdx}" data-rank="2"><span class="sd-medal">🥈</span><span class="sd-rank-num">2nd</span></button>
              <button class="sd-rank-btn${btn3 ? ' active' : ''}" data-card="${cardIdx}" data-rank="3"><span class="sd-medal">🥉</span><span class="sd-rank-num">3rd</span></button>
            </div>
          </div>
        </div>`;
    }).join('');

    if (submitBtnEl) submitBtnEl.disabled = !isRankingComplete();
    if (streakEl) streakEl.innerHTML = state.showdown.streak > 0
      ? `🔥 Streak: <strong>${state.showdown.streak}</strong>`
      : `Best: <strong>${state.showdown.bestStreak}</strong>`;
  }

  function onSubmitShowdown() {
    const { correctOrder, userRanking } = state.showdown;
    let score = 0;
    for (let i = 0; i < 3; i++) if (userRanking[i] === correctOrder[i]) score++;
    state.showdown.totalPlayed++;
    if (score === 3) {
      state.showdown.totalCorrect3++;
      state.showdown.streak++;
      if (state.showdown.streak > state.showdown.bestStreak) state.showdown.bestStreak = state.showdown.streak;
    } else {
      state.showdown.streak = 0;
    }
    state.showdown.phase = 'result';
    saveShowdownState();
    // Briefly reveal calories on the cards, then transition to result screen
    const comboRowEl = document.getElementById('sdComboRow');
    if (comboRowEl) comboRowEl.classList.add('sd-reveal-cal');
    setTimeout(() => renderShowdownResult(score), 700);
  }

  function renderShowdownResult(score) {
    const { meals, correctOrder, userRanking, streak, bestStreak, totalPlayed, totalCorrect3 } = state.showdown;
    const isPerfect = score === 3;
    const heading = isPerfect ? '🎉 Perfect Ranking!' : score === 2 ? '👍 Almost There!' : score === 1 ? '🤔 Keep Practising' : '❌ Not Quite';
    const streakText = streak > 1 ? `🔥 ${streak} perfect in a row!` : streak === 1 ? '🎯 1 perfect round!' : 'No streak yet';
    const RANK_LABELS = ['🥇 Healthiest', '🥈 Middle', '🥉 Least Healthy'];
    const barCls = pct => pct >= 100 ? 'sd-mini-bar-over' : pct >= 75 ? 'sd-mini-bar-warn' : 'sd-mini-bar-ok';

    let resultRowsHtml = '';
    for (let rankPos = 0; rankPos < 3; rankPos++) {
      const correctCardIdx = correctOrder[rankPos];
      const isCorrect      = userRanking[rankPos] === correctCardIdx;
      const meal           = meals[correctCardIdx];
      const na   = meal.main.sodium + meal.drink.sodium;
      const sf   = meal.main.satFat + meal.drink.satFat;
      const sug  = meal.main.sugar  + meal.drink.sugar;
      const naPct  = Math.min((na  / MOH.sodium.value)  * 100, 100);
      const sfPct  = Math.min((sf  / MOH.satFat.value)  * 100, 100);
      const sugPct = Math.min((sug / MOH.sugar.value)   * 100, 100);
      let whyText = na >= 1400 ? `High sodium: ${na} mg (${Math.round(naPct)}% of daily limit)`
        : sf >= 12  ? `High sat. fat: ${sf} g (${Math.round(sfPct)}% of daily limit)`
        : sug >= 30 ? `High sugar: ${sug} g (${Math.round(sugPct)}% of daily limit)`
        : `Sodium: ${na} mg · Sat fat: ${sf} g · Sugar: ${sug} g`;

      resultRowsHtml += `
        <div class="sd-result-row ${isCorrect ? 'sd-result-correct' : 'sd-result-wrong'}">
          <span class="sd-result-icon">${isCorrect ? '✅' : '❌'}</span>
          <div class="sd-result-text">
            <strong>${RANK_LABELS[rankPos]}: ${meal.main.emoji} ${meal.main.name} + ${meal.drink.emoji} ${meal.drink.name}</strong>
            <span class="sd-result-why">${whyText}</span>
            <div class="sd-mini-bars">
              <div class="sd-mini-bar-row"><span class="sd-mini-bar-label">Sodium</span><div class="sd-mini-bar-track"><div class="sd-mini-bar-fill ${barCls(naPct)}" style="width:${naPct}%"></div></div><span class="sd-mini-bar-val">${na} mg</span></div>
              <div class="sd-mini-bar-row"><span class="sd-mini-bar-label">Sat Fat</span><div class="sd-mini-bar-track"><div class="sd-mini-bar-fill ${barCls(sfPct)}" style="width:${sfPct}%"></div></div><span class="sd-mini-bar-val">${sf} g</span></div>
              <div class="sd-mini-bar-row"><span class="sd-mini-bar-label">Sugar</span><div class="sd-mini-bar-track"><div class="sd-mini-bar-fill ${barCls(sugPct)}" style="width:${sugPct}%"></div></div><span class="sd-mini-bar-val">${sug} g</span></div>
            </div>
          </div>
        </div>`;
    }

    document.getElementById('sdModalContent').innerHTML = `
      <h2>${heading}</h2>
      <div class="sd-score-line">You got <strong>${score}/3</strong> correct${isPerfect ? ' — flawless!' : ''}</div>
      <div class="sd-result-rows">${resultRowsHtml}</div>
      <div class="sd-streak"><span class="sd-streak-num">${streakText}</span>Best streak: ${bestStreak} &nbsp;·&nbsp; Perfects: ${totalCorrect3} / ${totalPlayed}</div>
      <div class="sd-play-again-row">
        <button class="btn btn-success" id="sdPlayAgainBtn">▶ Play Again</button>
        <button class="btn btn-secondary" id="sdCloseBtn">Close</button>
      </div>`;

    document.getElementById('sdPlayAgainBtn').addEventListener('click', () => {
      generateShowdown();
      renderShowdownModalContent();
    });
    document.getElementById('sdCloseBtn').addEventListener('click', closeShowdownModal);
  }

  function renderShowdownIdleState() {
    const sdSection = document.getElementById('sdSection');
    if (!sdSection) return;
    const sd = state.showdown;
    const streakHtml = sd.streak > 0
      ? `🔥 Streak: <strong>${sd.streak}</strong>`
      : `Best: <strong>${sd.bestStreak}</strong>`;
    sdSection.innerHTML = `
      <div class="sd-teaser-header">
        <span class="sd-title">⚔️ Meal Showdown</span>
        <span class="sd-streak-display">${streakHtml}</span>
      </div>
      <p class="sd-description">Rank 3 random hawker bundles from <strong>healthiest</strong> to <strong>least healthy</strong> and test your nutrition knowledge!</p>
      <div class="sd-teaser-stats">
        <span>🎮 Played: <strong>${sd.totalPlayed}</strong></span>
        <span>🎯 Perfect: <strong>${sd.totalCorrect3}</strong></span>
        <span>🏆 Best: <strong>${sd.bestStreak}</strong></span>
      </div>
      <button class="btn btn-primary sd-play-btn" id="sdPlayBtn">⚔️ Play Showdown</button>`;

    document.getElementById('sdPlayBtn').addEventListener('click', () => {
      generateShowdown();
      openShowdownModal();
    });
  }

  function openShowdownModal() {
    document.getElementById('sdModal').classList.remove('hidden');
    document.body.classList.add('sd-modal-open');
    renderShowdownModalContent();
  }

  function closeShowdownModal() {
    document.getElementById('sdModal').classList.add('hidden');
    document.body.classList.remove('sd-modal-open');
    state.showdown.phase = 'idle';
    renderShowdownIdleState();
  }

  function renderShowdownModalContent() {
    const { streak, bestStreak } = state.showdown;
    const content = document.getElementById('sdModalContent');
    content.innerHTML = `
      <div class="sd-modal-hdr">
        <div>
          <div class="sd-title">⚔️ Meal Showdown</div>
          <div class="sd-modal-sub">Rank from <strong>healthiest 🥇</strong> to <strong>least healthy 🥉</strong></div>
        </div>
        <div class="sd-streak-display" id="sdStreakInline">${streak > 0 ? `🔥 Streak: <strong>${streak}</strong>` : `Best: <strong>${bestStreak}</strong>`}</div>
      </div>
      <div class="sd-combo-row" id="sdComboRow"></div>
      <div class="sd-submit-row">
        <button class="btn btn-secondary" id="sdNewBtn">↺ New</button>
        <button class="btn btn-success" id="sdSubmitBtn" disabled>Submit Ranking</button>
      </div>`;

    renderShowdown();

    document.getElementById('sdNewBtn').addEventListener('click', () => {
      generateShowdown();
      renderShowdownModalContent();
    });
    document.getElementById('sdComboRow').addEventListener('click', e => {
      const btn = e.target.closest('[data-card][data-rank]');
      if (btn) onRankSelect(Number(btn.dataset.card), Number(btn.dataset.rank));
    });
    document.getElementById('sdSubmitBtn').addEventListener('click', () => {
      if (isRankingComplete()) onSubmitShowdown();
    });
  }

  function initShowdown() {
    loadShowdownState();
    renderShowdownIdleState();
    // Wire persistent modal close handlers (backdrop click and × button)
    document.getElementById('sdModalClose').addEventListener('click', closeShowdownModal);
    document.getElementById('sdModal').addEventListener('click', e => {
      if (e.target === document.getElementById('sdModal')) closeShowdownModal();
    });
  }

  // ── 9. INIT ───────────────────────────────────────────────────────────────

  loadState();
  renderCategoryPills();
  render();
  initShowdown();

})();
