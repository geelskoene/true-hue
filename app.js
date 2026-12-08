// TrueHue - Main Application Logic
// State management, scoring engine, SVG chart generators, and interaction controllers

(function () {
  'use strict';

  // Application State
  const state = {
    currentScreen: 'landing', // 'landing' | 'tutorial' | 'quiz' | 'analyzing' | 'results'
    currentQuestionIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null), // stores optionIndex (0-3)
    history: [],
    results: null,
    activeResultTab: 'overview',
    keyboardNavEnabled: true,
    autoAdvanceTimeout: null
  };

  // DOM Elements cache
  let dom = {};

  // Initialize Application
  document.addEventListener('DOMContentLoaded', () => {
    cacheDomElements();
    bindEvents();
    checkForSavedResult();
    initAds();
  });

  // ------------------------------------------------------------------------
  // ADSENSE — SAFE LOADER (AdSense add-on; does not affect scoring or quiz)
  // Only pushes slots that are currently visible, once each. If the
  // publisher ID is still the placeholder, adsbygoogle will simply not
  // load — the quiz, charts and results keep working. Errors are caught
  // so a blocked/placeholder ad script can never break the test.
  // ------------------------------------------------------------------------
  function initAds() {
    try {
      const slots = document.querySelectorAll('.adsbygoogle:not([data-ad-loaded])');
      slots.forEach((slot) => {
        // Skip hidden slots (e.g. quiz/results screens not yet shown).
        // They are initialised when their screen becomes visible.
        const rect = slot.getBoundingClientRect();
        const isVisible = rect.width > 0 && slot.offsetParent !== null;
        if (!isVisible) return;
        // Queue the standard AdSense slot push even if the async library
        // has not finished loading yet. The library drains this queue later.
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        slot.setAttribute('data-ad-loaded', 'true');
      });
    } catch (e) {
      // Never let advertising break the personality test.
      if (window.console && console.warn) console.warn('AdSense slot initialisation skipped:', e);
    }
  }

  function cacheDomElements() {
    dom = {
      // Screens
      landingScreen: document.getElementById('landing-screen'),
      quizScreen: document.getElementById('quiz-screen'),
      analyzingScreen: document.getElementById('analyzing-screen'),
      resultsScreen: document.getElementById('results-screen'),
      tutorialModal: document.getElementById('tutorial-modal'),

      // Quiz Elements
      quizProgressBar: document.getElementById('quiz-progress-bar'),
      quizProgressText: document.getElementById('quiz-progress-text'),
      liveLeanWidget: document.getElementById('live-lean-widget'),
      quizCategoryBadge: document.getElementById('quiz-category-badge'),
      quizEstimatedTime: document.getElementById('quiz-estimated-time'),
      questionNumber: document.getElementById('question-number'),
      questionScenario: document.getElementById('question-scenario'),
      optionsContainer: document.getElementById('options-container'),
      btnBack: document.getElementById('btn-quiz-back'),
      btnNext: document.getElementById('btn-quiz-next'),

      // Analyzing Elements
      analyzingStatusText: document.getElementById('analyzing-status-text'),
      analyzingProgressBar: document.getElementById('analyzing-progress-bar'),

      // Results Elements
      resultsHeroBadge: document.getElementById('results-hero-badge'),
      resultsArchetypeName: document.getElementById('results-archetype-name'),
      resultsArchetypeSubtitle: document.getElementById('results-archetype-subtitle'),
      resultsArchetypeTagline: document.getElementById('results-archetype-tagline'),
      resultsOverallDescription: document.getElementById('results-overall-description'),
      resultsDonutChartContainer: document.getElementById('donut-chart-container'),
      resultsRadarChartContainer: document.getElementById('radar-chart-container'),
      resultsColorPillsContainer: document.getElementById('results-color-pills'),
      tabButtons: document.querySelectorAll('.results-tab-btn'),
      tabPanels: document.querySelectorAll('.results-tab-panel'),

      // Modal & Toast
      shareModal: document.getElementById('share-modal'),
      shareModalContent: document.getElementById('share-modal-text'),
      toastMessage: document.getElementById('toast-message'),

      // Global buttons
      btnStartTest: document.getElementById('btn-start-test'),
      btnStartFromHero: document.getElementById('btn-start-from-hero'),
      btnOpenTutorial: document.getElementById('btn-open-tutorial'),
      btnCloseTutorial: document.getElementById('btn-close-tutorial'),
      btnStartFromTutorial: document.getElementById('btn-start-from-tutorial'),
      btnRestartTest: document.getElementById('btn-restart-test'),
      btnPrintResults: document.getElementById('btn-print-results'),
      btnShareResults: document.getElementById('btn-share-results'),
      btnCloseShareModal: document.getElementById('btn-close-share-modal'),
      btnCopyShareText: document.getElementById('btn-copy-share-text'),
      brandHomeLink: document.getElementById('brand-home-link'),
      footerTutorialTrigger: document.getElementById('footer-tutorial-trigger'),
      footerRestartTrigger: document.getElementById('footer-restart-trigger')
    };
  }

  function bindEvents() {
    // Navigation / Actions
    if (dom.btnStartTest) dom.btnStartTest.addEventListener('click', startQuiz);
    if (dom.btnStartFromHero) dom.btnStartFromHero.addEventListener('click', startQuiz);
    if (dom.btnOpenTutorial) dom.btnOpenTutorial.addEventListener('click', openTutorial);
    if (dom.btnCloseTutorial) dom.btnCloseTutorial.addEventListener('click', closeTutorial);
    if (dom.footerTutorialTrigger) dom.footerTutorialTrigger.addEventListener('click', openTutorial);
    if (dom.footerRestartTrigger) dom.footerRestartTrigger.addEventListener('click', handleRestartTest);
    if (dom.brandHomeLink) dom.brandHomeLink.addEventListener('click', () => {
      if (state.currentScreen === 'quiz' && state.currentQuestionIndex > 0) {
        if (confirm("Return to home? Your current test progress will be lost.")) {
          switchScreen('landing');
        }
      } else {
        switchScreen('landing');
      }
    });
    // Only ONE Start button exists on the homepage (hero). The tutorial
    // button now only closes the tutorial — it does not start the test.
    if (dom.btnStartFromTutorial) dom.btnStartFromTutorial.addEventListener('click', () => {
      closeTutorial();
    });

    if (dom.btnBack) dom.btnBack.addEventListener('click', handlePreviousQuestion);
    if (dom.btnNext) dom.btnNext.addEventListener('click', handleNextQuestion);

    if (dom.btnRestartTest) dom.btnRestartTest.addEventListener('click', handleRestartTest);
    if (dom.btnPrintResults) dom.btnPrintResults.addEventListener('click', handlePrintResults);
    if (dom.btnShareResults) dom.btnShareResults.addEventListener('click', handleOpenShareModal);
    if (dom.btnCloseShareModal) dom.btnCloseShareModal.addEventListener('click', handleCloseShareModal);
    if (dom.btnCopyShareText) dom.btnCopyShareText.addEventListener('click', handleCopyShareText);

    // Results Tabs
    if (dom.tabButtons) {
      dom.tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
          const tab = e.currentTarget.getAttribute('data-tab');
          switchResultTab(tab);
        });
      });
    }

    // Keyboard Shortcuts (1-4, A-D, Arrows)
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Close modals on clicking backdrop
    window.addEventListener('click', (e) => {
      if (e.target === dom.tutorialModal) closeTutorial();
      if (e.target === dom.shareModal) handleCloseShareModal();
    });
  }

  // =========================================================================
  // SCREEN SWITCHING
  // =========================================================================
  function switchScreen(screenName) {
    state.currentScreen = screenName;

    // Hide all screens
    [dom.landingScreen, dom.quizScreen, dom.analyzingScreen, dom.resultsScreen].forEach(el => {
      if (el) {
        el.classList.add('hidden');
        el.classList.remove('active');
      }
    });

    // Show target screen
    let target = null;
    if (screenName === 'landing') target = dom.landingScreen;
    if (screenName === 'quiz') target = dom.quizScreen;
    if (screenName === 'analyzing') target = dom.analyzingScreen;
    if (screenName === 'results') target = dom.resultsScreen;

    if (target) {
      target.classList.remove('hidden');
      // trigger reflow for smooth animation
      void target.offsetWidth;
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Initialise any ad slot on the newly visible screen (safe, once-only).
      setTimeout(initAds, 350);
    }
  }

  // =========================================================================
  // TUTORIAL MODAL
  // =========================================================================
  function openTutorial() {
    if (dom.tutorialModal) {
      dom.tutorialModal.classList.remove('hidden');
      dom.tutorialModal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeTutorial() {
    if (dom.tutorialModal) {
      dom.tutorialModal.classList.add('hidden');
      dom.tutorialModal.setAttribute('aria-hidden', 'true');
    }
  }

  // =========================================================================
  // QUIZ ENGINE
  // =========================================================================
  function startQuiz() {
    state.currentQuestionIndex = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.history = [];
    switchScreen('quiz');
    renderQuestion(0);
  }

  // Display-only running profile for the quiz. It uses the same option score
  // weights as the existing final calculation but does not alter or replace
  // calculateResults(), the stored answers, or the final scoring system.
  function updateLiveLean() {
    if (!dom.liveLeanWidget) return;

    const colors = ['red', 'blue', 'yellow', 'green'];
    const raw = { red: 0, blue: 0, yellow: 0, green: 0 };
    QUESTIONS.forEach((question, idx) => {
      const chosen = state.answers[idx];
      if (chosen === null || !question.options[chosen]) return;
      const scores = question.options[chosen].scores;
      for (const [color, points] of Object.entries(scores)) {
        raw[color] = (raw[color] || 0) + points;
      }
    });

    const total = colors.reduce((sum, color) => sum + raw[color], 0);
    const percentages = { red: 0, blue: 0, yellow: 0, green: 0 };
    if (total > 0) {
      colors.forEach(color => {
        percentages[color] = Math.round((raw[color] / total) * 100);
      });
      const remainder = 100 - colors.reduce((sum, color) => sum + percentages[color], 0);
      if (remainder !== 0) {
        const highest = colors.reduce((a, b) => raw[a] >= raw[b] ? a : b);
        percentages[highest] += remainder;
      }
    }

    colors.forEach(color => {
      const fill = dom.liveLeanWidget.querySelector(`#lean-${color}-fill`);
      const label = dom.liveLeanWidget.querySelector(`#lean-${color}-percent`);
      const bar = dom.liveLeanWidget.querySelector(`[data-color="${color}"]`);
      const value = percentages[color];
      if (fill) fill.style.height = `${value}%`;
      if (label) label.textContent = `${value}%`;
      if (bar) bar.setAttribute('aria-label', `${color[0].toUpperCase() + color.slice(1)} ${value}%`);
    });
  }

  function renderQuestion(index) {
    state.currentQuestionIndex = index;
    const q = QUESTIONS[index];
    if (!q) return;

    // Update Progress
    const progressPct = Math.round(((index) / QUESTIONS.length) * 100);
    if (dom.quizProgressBar) dom.quizProgressBar.style.width = `${progressPct}%`;
    if (dom.quizProgressText) dom.quizProgressText.textContent = `${index + 1} of ${QUESTIONS.length}`;
    if (dom.quizCategoryBadge) dom.quizCategoryBadge.textContent = q.category;

    // Estimated time remaining (approx 12s per question)
    const remainingQuestions = QUESTIONS.length - index;
    const remainingMins = Math.max(1, Math.ceil((remainingQuestions * 12) / 60));
    if (dom.quizEstimatedTime) dom.quizEstimatedTime.textContent = `~${remainingMins} min remaining`;

    // Question content
    if (dom.questionNumber) dom.questionNumber.textContent = `Question ${index + 1}`;
    if (dom.questionScenario) dom.questionScenario.textContent = q.scenario;

    // Back Button state
    if (dom.btnBack) {
      dom.btnBack.disabled = (index === 0);
      dom.btnBack.style.opacity = (index === 0) ? '0.4' : '1';
    }

    // Render Options
    if (dom.optionsContainer) {
      dom.optionsContainer.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D'];
      const chosenOptionIndex = state.answers[index];

      q.options.forEach((opt, optIdx) => {
        const isSelected = (chosenOptionIndex === optIdx);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `option-card ${isSelected ? 'selected' : ''}`;
        card.setAttribute('data-option-index', optIdx);
        card.setAttribute('aria-label', `Option ${letters[optIdx]}: ${opt.text}`);

        card.innerHTML = `
          <div class="option-badge">
            <span class="option-letter">${letters[optIdx]}</span>
            <span class="option-key-hint">${optIdx + 1}</span>
          </div>
          <div class="option-text">${opt.text}</div>
          <div class="option-check-circle" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
            </svg>
          </div>
        `;

        card.addEventListener('click', () => selectOption(optIdx));
        dom.optionsContainer.appendChild(card);
      });
    }

    // Next button state
    if (dom.btnNext) {
      const hasAnswer = (state.answers[index] !== null);
      dom.btnNext.disabled = !hasAnswer;
      dom.btnNext.style.opacity = hasAnswer ? '1' : '0.4';
      dom.btnNext.textContent = (index === QUESTIONS.length - 1) ? 'Complete Test' : 'Next';
    }

    updateLiveLean();
  }

  function selectOption(optionIndex) {
    if (state.autoAdvanceTimeout) {
      clearTimeout(state.autoAdvanceTimeout);
      state.autoAdvanceTimeout = null;
    }

    state.answers[state.currentQuestionIndex] = optionIndex;
    updateLiveLean();

    // Visual selection highlight
    const cards = dom.optionsContainer.querySelectorAll('.option-card');
    cards.forEach((card, idx) => {
      if (idx === optionIndex) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });

    if (dom.btnNext) {
      dom.btnNext.disabled = false;
      dom.btnNext.style.opacity = '1';
    }

    // Smooth auto-advance after brief visual acknowledgement
    state.autoAdvanceTimeout = setTimeout(() => {
      state.autoAdvanceTimeout = null;
      handleNextQuestion();
    }, 280);
  }

  function handlePreviousQuestion() {
    if (state.autoAdvanceTimeout) {
      clearTimeout(state.autoAdvanceTimeout);
      state.autoAdvanceTimeout = null;
    }

    if (state.currentQuestionIndex > 0) {
      renderQuestion(state.currentQuestionIndex - 1);
    }
  }

  function handleNextQuestion() {
    if (state.autoAdvanceTimeout) {
      clearTimeout(state.autoAdvanceTimeout);
      state.autoAdvanceTimeout = null;
    }

    if (state.answers[state.currentQuestionIndex] === null) return;

    if (state.currentQuestionIndex < QUESTIONS.length - 1) {
      renderQuestion(state.currentQuestionIndex + 1);
    } else {
      // Completed all 30 questions
      finishQuiz();
    }
  }

  function handleKeyboardNavigation(e) {
    if (state.currentScreen !== 'quiz') return;

    // Ignore if typing in an input
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    const key = e.key.toUpperCase();

    // 1-4 or A-D for options
    let selectedIdx = null;
    if (['1', 'A'].includes(key)) selectedIdx = 0;
    if (['2', 'B'].includes(key)) selectedIdx = 1;
    if (['3', 'C'].includes(key)) selectedIdx = 2;
    if (['4', 'D'].includes(key)) selectedIdx = 3;

    if (selectedIdx !== null) {
      e.preventDefault();
      selectOption(selectedIdx);
      return;
    }

    // Left Arrow for back
    if (e.key === 'ArrowLeft' && state.currentQuestionIndex > 0) {
      e.preventDefault();
      handlePreviousQuestion();
      return;
    }

    // Right Arrow or Enter for next if already answered
    if ((e.key === 'ArrowRight' || e.key === 'Enter') && state.answers[state.currentQuestionIndex] !== null) {
      e.preventDefault();
      handleNextQuestion();
      return;
    }
  }

  // =========================================================================
  // SCORING ALGORITHM & TRANSITION
  // =========================================================================
  function finishQuiz() {
    switchScreen('analyzing');

    // Run progressive calculation animation
    const stages = [
      { text: "Evaluating 30 situational responses...", progress: 25, delay: 0 },
      { text: "Calculating behavioral vectors across 5 dimensions...", progress: 55, delay: 600 },
      { text: "Mapping primary and secondary chromatic archetypes...", progress: 85, delay: 1200 },
      { text: "Synthesizing your personalized TrueHue report...", progress: 100, delay: 1800 }
    ];

    stages.forEach(stage => {
      setTimeout(() => {
        if (dom.analyzingStatusText) dom.analyzingStatusText.textContent = stage.text;
        if (dom.analyzingProgressBar) dom.analyzingProgressBar.style.width = `${stage.progress}%`;
      }, stage.delay);
    });

    setTimeout(() => {
      const results = calculateResults();
      state.results = results;
      saveResultToStorage(results);
      renderResults(results);
      switchScreen('results');
    }, 2400);
  }

  function calculateResults() {
    const rawScores = { red: 0, blue: 0, yellow: 0, green: 0 };
    const categoryScores = {
      "Teamwork & Leadership": { red: 0, blue: 0, yellow: 0, green: 0 },
      "Crisis & Pressure": { red: 0, blue: 0, yellow: 0, green: 0 },
      "Communication & Conflict": { red: 0, blue: 0, yellow: 0, green: 0 },
      "Social Dynamics & Relationships": { red: 0, blue: 0, yellow: 0, green: 0 },
      "Decision-Making & Strategy": { red: 0, blue: 0, yellow: 0, green: 0 }
    };

    QUESTIONS.forEach((q, idx) => {
      const chosenOptIdx = state.answers[idx];
      if (chosenOptIdx !== null && q.options[chosenOptIdx]) {
        const optionScores = q.options[chosenOptIdx].scores;
        for (const [color, pts] of Object.entries(optionScores)) {
          rawScores[color] = (rawScores[color] || 0) + pts;
          if (categoryScores[q.category]) {
            categoryScores[q.category][color] = (categoryScores[q.category][color] || 0) + pts;
          }
        }
      }
    });

    const totalRaw = rawScores.red + rawScores.blue + rawScores.yellow + rawScores.green;

    // Calculate percentages ensuring exact 100% total
    let pcts = {
      red: Math.round((rawScores.red / totalRaw) * 100),
      blue: Math.round((rawScores.blue / totalRaw) * 100),
      yellow: Math.round((rawScores.yellow / totalRaw) * 100),
      green: Math.round((rawScores.green / totalRaw) * 100)
    };

    const diff = 100 - (pcts.red + pcts.blue + pcts.yellow + pcts.green);
    if (diff !== 0) {
      // Apply remainder to the highest raw score
      const highestColor = Object.keys(rawScores).reduce((a, b) => rawScores[a] >= rawScores[b] ? a : b);
      pcts[highestColor] += diff;
    }

    // Sort colors by percentage/raw points
    const sorted = Object.keys(pcts).sort((a, b) => {
      if (pcts[b] !== pcts[a]) return pcts[b] - pcts[a];
      return rawScores[b] - rawScores[a];
    });

    const primaryColor = sorted[0];
    const secondaryColor = sorted[1];
    const tertiaryColor = sorted[2];
    const quaternaryColor = sorted[3];

    // Look up archetype
    const archetypeKey = `${primaryColor}-${secondaryColor}`;
    const archetypeData = ARCHETYPES[archetypeKey] || ARCHETYPES["red-yellow"];

    return {
      date: new Date().toISOString(),
      rawScores,
      percentages: pcts,
      sortedColors: sorted,
      primaryColor,
      secondaryColor,
      tertiaryColor,
      quaternaryColor,
      archetypeKey,
      archetype: archetypeData,
      categoryScores
    };
  }

  // =========================================================================
  // RESULTS RENDERING
  // =========================================================================
  function renderResults(results) {
    const { primaryColor, secondaryColor, percentages, archetype, categoryScores } = results;
    const primProfile = COLOR_PROFILES[primaryColor];
    const secProfile = COLOR_PROFILES[secondaryColor];

    // Hero Badge & Headings
    if (dom.resultsHeroBadge) {
      dom.resultsHeroBadge.innerHTML = `
        <span class="color-dot" style="background: ${primProfile.accent}"></span>
        <span class="badge-text">Primary: <strong>${primProfile.title}</strong> (${percentages[primaryColor]}%) &bull; Secondary: <strong>${secProfile.title}</strong> (${percentages[secondaryColor]}%)</span>
      `;
    }

    if (dom.resultsArchetypeName) dom.resultsArchetypeName.textContent = archetype.combinationName;
    if (dom.resultsArchetypeSubtitle) dom.resultsArchetypeSubtitle.textContent = archetype.subtitle;
    if (dom.resultsArchetypeTagline) dom.resultsArchetypeTagline.textContent = `"${archetype.tagline}"`;
    if (dom.resultsOverallDescription) dom.resultsOverallDescription.textContent = archetype.overallDescription;

    // Render Donut & Radar Charts
    renderDonutChart(percentages, primaryColor);
    renderRadarChart(percentages);

    // Render Color Breakdown Pills / Cards
    renderColorBreakdownPills(percentages, results.sortedColors);

    // Populate Detailed Tab Panels
    renderOverviewPanel(results);
    renderDetailedAnalysisPanel(results);
    renderInsightsPanel(results);
    renderSynergyPanel(results);

    // Default to Overview Tab
    switchResultTab('overview');
  }

  // =========================================================================
  // SVG CHART BUILDERS
  // =========================================================================
  function renderDonutChart(pcts, primaryColor) {
    if (!dom.resultsDonutChartContainer) return;

    // Ordered sequence for donut: Red, Yellow, Green, Blue
    const sequence = ['red', 'yellow', 'green', 'blue'];
    const radius = 80;
    const strokeWidth = 26;
    const circumference = 2 * Math.PI * radius; // ~502.65

    let accumulatedPct = 0;
    let pathsSvg = '';

    sequence.forEach(color => {
      const pct = pcts[color];
      const strokeDash = (pct / 100) * circumference;
      const strokeOffset = circumference - (accumulatedPct / 100) * circumference;
      const colorAccent = COLOR_PROFILES[color].accent;

      pathsSvg += `
        <circle 
          class="donut-segment"
          cx="110" cy="110" r="${radius}"
          fill="none"
          stroke="${colorAccent}"
          stroke-width="${strokeWidth}"
          stroke-dasharray="${strokeDash} ${circumference}"
          stroke-dashoffset="${strokeOffset}"
          stroke-linecap="butt"
        />
      `;
      accumulatedPct += pct;
    });

    const primProf = COLOR_PROFILES[primaryColor] || COLOR_PROFILES.red;
    const primPct = pcts[primaryColor] || 0;

    dom.resultsDonutChartContainer.innerHTML = `
      <svg class="donut-svg" viewBox="0 0 220 220" width="100%" height="100%">
        <!-- Background Track -->
        <circle cx="110" cy="110" r="${radius}" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="${strokeWidth}"/>
        <g transform="rotate(-90 110 110)">
          ${pathsSvg}
        </g>
        <g class="donut-center-text">
          <text x="110" y="102" text-anchor="middle" class="donut-center-title">${primProf.archetype.toUpperCase()}</text>
          <text x="110" y="126" text-anchor="middle" class="donut-center-val" fill="${primProf.accent}">${primPct}%</text>
        </g>
      </svg>
    `;
  }

  function renderRadarChart(pcts) {
    if (!dom.resultsRadarChartContainer) return;

    // 4 axes: Red (North, 0°), Yellow (East, 90°), Green (South, 180°), Blue (West, 270°)
    const size = 260;
    const center = size / 2;
    const maxRadius = 88;

    // Function to calculate XY for an angle and radius
    // North is -90 deg
    function getPoint(angleDeg, valuePct) {
      const angleRad = (angleDeg - 90) * (Math.PI / 180);
      const r = (valuePct / 100) * maxRadius;
      return {
        x: center + r * Math.cos(angleRad),
        y: center + r * Math.sin(angleRad)
      };
    }

    // Grid circles (25%, 50%, 75%, 100%)
    let gridSvg = '';
    [0.25, 0.5, 0.75, 1.0].forEach(ratio => {
      const r = ratio * maxRadius;
      gridSvg += `<circle cx="${center}" cy="${center}" r="${r}" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="1" stroke-dasharray="${ratio < 1 ? '3 3' : 'none'}"/>`;
    });

    // Axis lines
    const axes = [
      { color: 'red', label: 'RED (Driver)', angle: 0 },
      { color: 'yellow', label: 'YELLOW (Influencer)', angle: 90 },
      { color: 'green', label: 'GREEN (Supporter)', angle: 180 },
      { color: 'blue', label: 'BLUE (Thinker)', angle: 270 }
    ];

    let axisLinesSvg = '';
    axes.forEach(axis => {
      const edge = getPoint(axis.angle, 100);
      axisLinesSvg += `<line x1="${center}" y1="${center}" x2="${edge.x}" y2="${edge.y}" stroke="rgba(0,0,0,0.08)" stroke-width="1.2"/>`;
    });

    // Polygon coordinates based on user's actual percentages clamped gracefully
    const scaleValue = (val) => Math.min(96, Math.max(18, (val || 0) * 1.8));

    const ptRed = getPoint(0, scaleValue(pcts.red));
    const ptYellow = getPoint(90, scaleValue(pcts.yellow));
    const ptGreen = getPoint(180, scaleValue(pcts.green));
    const ptBlue = getPoint(270, scaleValue(pcts.blue));

    const polygonPoints = `${ptRed.x},${ptRed.y} ${ptYellow.x},${ptYellow.y} ${ptGreen.x},${ptGreen.y} ${ptBlue.x},${ptBlue.y}`;

    dom.resultsRadarChartContainer.innerHTML = `
      <svg class="radar-svg" viewBox="0 0 ${size} ${size}" width="100%" height="100%">
        <defs>
          <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#E04848" stop-opacity="0.35"/>
            <stop offset="33%" stop-color="#F59E0B" stop-opacity="0.3"/>
            <stop offset="66%" stop-color="#10B981" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="#2563EB" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        ${gridSvg}
        ${axisLinesSvg}
        <!-- Data Polygon -->
        <polygon points="${polygonPoints}" fill="url(#radarGrad)" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Data points -->
        <circle cx="${ptRed.x}" cy="${ptRed.y}" r="4.5" fill="#E04848" stroke="#fff" stroke-width="1.5"/>
        <circle cx="${ptYellow.x}" cy="${ptYellow.y}" r="4.5" fill="#D97706" stroke="#fff" stroke-width="1.5"/>
        <circle cx="${ptGreen.x}" cy="${ptGreen.y}" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.5"/>
        <circle cx="${ptBlue.x}" cy="${ptBlue.y}" r="4.5" fill="#2563EB" stroke="#fff" stroke-width="1.5"/>
        <!-- Axis Labels -->
        <text x="${center}" y="22" text-anchor="middle" class="radar-label red-lbl">RED ${pcts.red}%</text>
        <text x="${size - 10}" y="${center + 4}" text-anchor="end" class="radar-label yellow-lbl">YELLOW ${pcts.yellow}%</text>
        <text x="${center}" y="${size - 12}" text-anchor="middle" class="radar-label green-lbl">GREEN ${pcts.green}%</text>
        <text x="10" y="${center + 4}" text-anchor="start" class="radar-label blue-lbl">BLUE ${pcts.blue}%</text>
      </svg>
    `;
  }

  function renderColorBreakdownPills(pcts, sortedColors) {
    if (!dom.resultsColorPillsContainer) return;

    let html = '';
    sortedColors.forEach((color, idx) => {
      const prof = COLOR_PROFILES[color];
      const pct = pcts[color];
      const rankLabel = idx === 0 ? 'Primary' : (idx === 1 ? 'Secondary' : (idx === 2 ? 'Tertiary' : 'Latent'));

      // "Your Lean" — added to the ONE primary colour card only.
      const leanBadge = idx === 0
        ? `<span class="your-lean-badge" style="color: ${prof.accent}; background: ${prof.lightAccent};">Your Lean: ${prof.archetype} (${pct}%)</span>`
        : '';

      html += `
        <div class="color-breakdown-card color-card-${color}">
          ${leanBadge}
          <div class="color-card-top">
            <div class="color-badge-group">
              <span class="color-circle" style="background: ${prof.accent}"></span>
              <div>
                <div class="color-card-name">${prof.title}</div>
                <div class="color-card-rank">${rankLabel} Trait</div>
              </div>
            </div>
            <div class="color-card-pct" style="color: ${prof.accent}">${pct}%</div>
          </div>
          <div class="color-card-bar-track">
            <div class="color-card-bar-fill" style="width: ${pct}%; background: ${prof.gradient}"></div>
          </div>
          <p class="color-card-desc">${prof.description}</p>
          <div class="color-card-keywords">
            ${prof.keywords.map(kw => `<span class="kw-tag">${kw}</span>`).join('')}
          </div>
        </div>
      `;
    });

    dom.resultsColorPillsContainer.innerHTML = html;
  }

  // =========================================================================
  // DETAILED TAB PANELS CONTENT
  // =========================================================================
  function renderOverviewPanel(results) {
    const panel = document.getElementById('panel-overview');
    if (!panel) return;

    const { categoryScores, archetype, primaryColor, secondaryColor, percentages } = results;

    // Dimension breakdown calculations
    let categoryHtml = '';
    for (const [catName, scores] of Object.entries(categoryScores)) {
      const topCatColor = Object.keys(scores).reduce((a, b) => scores[a] >= scores[b] ? a : b);
      const prof = COLOR_PROFILES[topCatColor];
      const totalCatPts = scores.red + scores.blue + scores.yellow + scores.green || 1;
      const topPct = Math.round((scores[topCatColor] / totalCatPts) * 100);

      categoryHtml += `
        <div class="dimension-card">
          <div class="dim-header">
            <span class="dim-title">${catName}</span>
            <span class="dim-badge" style="color: ${prof.accent}; background: ${prof.lightAccent}">
              Leans ${prof.archetype} (${topPct}%)
            </span>
          </div>
          <div class="dim-mini-bar">
            <span class="bar-seg" style="width: ${(scores.red / totalCatPts) * 100}%; background: #E04848" title="Red"></span>
            <span class="bar-seg" style="width: ${(scores.yellow / totalCatPts) * 100}%; background: #D97706" title="Yellow"></span>
            <span class="bar-seg" style="width: ${(scores.green / totalCatPts) * 100}%; background: #059669" title="Green"></span>
            <span class="bar-seg" style="width: ${(scores.blue / totalCatPts) * 100}%; background: #2563EB" title="Blue"></span>
          </div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="report-section-grid">
        <div class="report-main-card">
          <h3 class="section-heading">Executive Personality Synthesis</h3>
          <p class="section-lead">${archetype.overallDescription}</p>
          
          <div class="executive-takeaways">
            <div class="takeaway-item">
              <div class="takeaway-icon red-accent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <div>
                <strong>Primary Driver (${percentages[primaryColor]}% ${COLOR_PROFILES[primaryColor].archetype})</strong>
                <p>Governs your instinctual baseline, how you act under pressure, and what you prioritize first.</p>
              </div>
            </div>
            <div class="takeaway-item">
              <div class="takeaway-icon blue-accent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              </div>
              <div>
                <strong>Secondary Modifier (${percentages[secondaryColor]}% ${COLOR_PROFILES[secondaryColor].archetype})</strong>
                <p>Refines your delivery, balances your raw impulses, and adds strategic depth to your actions.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="report-side-card">
          <h3 class="section-heading">Situational Consistency Matrix</h3>
          <p class="section-subtext">How your colour profile shifts across five real-life situational environments based on your 30 answers:</p>
          <div class="dimensions-list">
            ${categoryHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderDetailedAnalysisPanel(results) {
    const panel = document.getElementById('panel-analysis');
    if (!panel) return;

    const { archetype } = results;

    panel.innerHTML = `
      <div class="analysis-grid">
        <!-- Strengths -->
        <div class="analysis-card strengths-card">
          <div class="card-icon-header">
            <div class="card-icon-pill green-accent">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <h4>Your Core Super-Strengths</h4>
          </div>
          <ul class="bullet-list">
            ${archetype.strengths.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <!-- Potential Blindspots -->
        <div class="analysis-card weaknesses-card">
          <div class="card-icon-header">
            <div class="card-icon-pill red-accent">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <h4>Potential Blindspots & Overextensions</h4>
          </div>
          <ul class="bullet-list">
            ${archetype.weaknesses.map(w => `<li>${w}</li>`).join('')}
          </ul>
        </div>

        <!-- Communication Style -->
        <div class="analysis-card">
          <div class="card-icon-header">
            <div class="card-icon-pill yellow-accent">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h4>Communication & Expression</h4>
          </div>
          <div class="sub-analysis-block">
            <strong>Natural Style:</strong>
            <p>${archetype.communication.style}</p>
          </div>
          <div class="sub-analysis-block">
            <strong>What Frustrates You:</strong>
            <p>${archetype.communication.frustrations}</p>
          </div>
          <div class="sub-analysis-block highlight-quote">
            <strong>Advice for Collaborators:</strong>
            <p>${archetype.communication.tipsForOthers}</p>
          </div>
        </div>

        <!-- Crisis & Challenge Response -->
        <div class="analysis-card">
          <div class="card-icon-header">
            <div class="card-icon-pill blue-accent">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <h4>Approach to Challenges & Crisis</h4>
          </div>
          <p>${archetype.challenges}</p>
        </div>

        <!-- Behaviour in Groups & Teams -->
        <div class="analysis-card">
          <div class="card-icon-header">
            <div class="card-icon-pill green-accent">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h4>Group & Team Dynamics</h4>
          </div>
          <p>${archetype.groupDynamics}</p>
        </div>

        <!-- Decision-Making Blueprint -->
        <div class="analysis-card">
          <div class="card-icon-header">
            <div class="card-icon-pill red-accent">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>
            </div>
            <h4>Decision-Making Blueprint</h4>
          </div>
          <p>${archetype.decisionMaking}</p>
        </div>
      </div>
    `;
  }

  function renderInsightsPanel(results) {
    const panel = document.getElementById('panel-insights');
    if (!panel) return;

    const { archetype } = results;

    panel.innerHTML = `
      <div class="insights-container">
        <!-- 3 Things you might not realize -->
        <div class="insight-spotlight-card">
          <div class="spotlight-header">
            <span class="spotlight-tag">Hidden Subconscious Patterns</span>
            <h3>Three Things You Might Not Realise About Yourself</h3>
          </div>
          <div class="three-insights-grid">
            ${archetype.insights.unrealisedThings.map((item, idx) => `
              <div class="insight-item-box">
                <span class="insight-num">0${idx + 1}</span>
                <p class="insight-text">${item}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Triad of Key Psychometric Takeaways -->
        <div class="insights-triad-grid">
          <div class="triad-card">
            <div class="triad-pill yellow-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span>Hidden Dimension</span>
            </div>
            <h4>Most Unexpected Trait</h4>
            <p>${archetype.insights.unexpectedTrait}</p>
          </div>

          <div class="triad-card highlight-border">
            <div class="triad-pill green-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>Competitive Edge</span>
            </div>
            <h4>Strongest Advantage</h4>
            <p>${archetype.insights.strongestAdvantage}</p>
          </div>

          <div class="triad-card">
            <div class="triad-pill blue-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span>Growth Invitation</span>
            </div>
            <h4>Key Area for Growth</h4>
            <p>${archetype.insights.growthArea}</p>
          </div>
        </div>

        <!-- Motivations & Environments -->
        <div class="environment-grid">
          <div class="env-card">
            <h4>What Fuels & Drains Your Battery</h4>
            <div class="fuel-drain-box">
              <div class="fuel-sub">
                <span class="fuel-badge">&#9650; What Truly Fuels You</span>
                <p>${archetype.motivations.fuel}</p>
              </div>
              <div class="drain-sub">
                <span class="drain-badge">&#9660; What Drains Your Energy</span>
                <p>${archetype.motivations.drain}</p>
              </div>
            </div>
          </div>

          <div class="env-card">
            <h4>Ideal Environments & Novelty</h4>
            <div class="env-desc-block">
              <strong>Settings Where You Flourish:</strong>
              <p>${archetype.idealEnvironments}</p>
            </div>
            <div class="env-desc-block">
              <strong>Approach to Change & New Experiences:</strong>
              <p>${archetype.newExperiences}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSynergyPanel(results) {
    const panel = document.getElementById('panel-synergy');
    if (!panel) return;

    const { archetype } = results;

    panel.innerHTML = `
      <div class="synergy-wrapper">
        <div class="perception-card">
          <div class="perception-col">
            <span class="perc-label">First Impression</span>
            <p class="perc-text">${archetype.howOthersPerceive.firstImpression}</p>
          </div>
          <div class="perception-divider"></div>
          <div class="perception-col">
            <span class="perc-label">Long-Term Reality</span>
            <p class="perc-text">${archetype.howOthersPerceive.longTermReality}</p>
          </div>
        </div>

        <h3 class="synergy-section-title">Colour Collaboration & Compatibility Guide</h3>
        <p class="synergy-intro-text">How your archetype navigates relationships and teamwork with each of the four colour types:</p>

        <div class="compat-grid">
          <!-- Collab with Red -->
          <div class="compat-card compat-red">
            <div class="compat-header">
              <span class="compat-dot" style="background: #E04848"></span>
              <h4>Collaborating with RED (The Driver)</h4>
            </div>
            <p>${archetype.compatibility.red}</p>
          </div>

          <!-- Collab with Blue -->
          <div class="compat-card compat-blue">
            <div class="compat-header">
              <span class="compat-dot" style="background: #2563EB"></span>
              <h4>Collaborating with BLUE (The Thinker)</h4>
            </div>
            <p>${archetype.compatibility.blue}</p>
          </div>

          <!-- Collab with Yellow -->
          <div class="compat-card compat-yellow">
            <div class="compat-header">
              <span class="compat-dot" style="background: #D97706"></span>
              <h4>Collaborating with YELLOW (The Influencer)</h4>
            </div>
            <p>${archetype.compatibility.yellow}</p>
          </div>

          <!-- Collab with Green -->
          <div class="compat-card compat-green">
            <div class="compat-header">
              <span class="compat-dot" style="background: #059669"></span>
              <h4>Collaborating with GREEN (The Supporter)</h4>
            </div>
            <p>${archetype.compatibility.green}</p>
          </div>
        </div>
      </div>
    `;
  }

  function switchResultTab(tabName) {
    state.activeResultTab = tabName;

    if (dom.tabButtons) {
      dom.tabButtons.forEach(btn => {
        const isActive = (btn.getAttribute('data-tab') === tabName);
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    if (dom.tabPanels) {
      dom.tabPanels.forEach(panel => {
        const isMatch = (panel.id === `panel-${tabName}`);
        panel.classList.toggle('active', isMatch);
        panel.classList.toggle('hidden', !isMatch);
      });
    }
  }

  // =========================================================================
  // UTILITY ACTIONS (Print, Share, Storage)
  // =========================================================================
  function handlePrintResults() {
    window.print();
  }

  function handleRestartTest() {
    if (confirm("Are you sure you want to restart the test? Your current progress will be reset.")) {
      localStorage.removeItem('truehue_saved_result');
      startQuiz();
    }
  }

  function handleOpenShareModal() {
    if (!state.results) return;
    const { archetype, percentages, primaryColor, secondaryColor } = state.results;

    const summaryText = [
      `🎨 TrueHue Personality Profile: ${archetype.combinationName} (${archetype.subtitle})`,
      `• Primary: ${COLOR_PROFILES[primaryColor].archetype} (${percentages[primaryColor]}%)`,
      `• Secondary: ${COLOR_PROFILES[secondaryColor].archetype} (${percentages[secondaryColor]}%)`,
      `• Full Breakdown: Red ${percentages.red}% | Blue ${percentages.blue}% | Yellow ${percentages.yellow}% | Green ${percentages.green}%`,
      `"${archetype.tagline}"`,
      `Discover your true colours at TrueHue!`
    ].join('\n');

    if (dom.shareModalContent) {
      dom.shareModalContent.textContent = summaryText;
    }
    if (dom.shareModal) {
      dom.shareModal.classList.remove('hidden');
    }
  }

  function handleCloseShareModal() {
    if (dom.shareModal) {
      dom.shareModal.classList.add('hidden');
    }
  }

  function handleCopyShareText() {
    if (!dom.shareModalContent) return;
    const text = dom.shareModalContent.textContent;
    navigator.clipboard.writeText(text).then(() => {
      showToast("Profile summary copied to clipboard!");
      handleCloseShareModal();
    }).catch(() => {
      showToast("Could not copy automatically. Please select and copy manually.");
    });
  }

  function showToast(msg) {
    if (!dom.toastMessage) return;
    dom.toastMessage.textContent = msg;
    dom.toastMessage.classList.remove('hidden');
    dom.toastMessage.classList.add('show');
    setTimeout(() => {
      dom.toastMessage.classList.remove('show');
      setTimeout(() => dom.toastMessage.classList.add('hidden'), 300);
    }, 2800);
  }

  function saveResultToStorage(res) {
    try {
      localStorage.setItem('truehue_saved_result', JSON.stringify(res));
    } catch (e) {
      console.warn('LocalStorage not available', e);
    }
  }

  function checkForSavedResult() {
    try {
      const saved = localStorage.getItem('truehue_saved_result');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.percentages && parsed.archetype) {
          // Provide button on landing page to view past report
          const banner = document.getElementById('saved-report-banner');
          if (banner) {
            banner.classList.remove('hidden');
            const viewBtn = document.getElementById('btn-view-saved-report');
            if (viewBtn) {
              viewBtn.addEventListener('click', () => {
                state.results = parsed;
                renderResults(parsed);
                switchScreen('results');
              });
            }
          }
        }
      }
    } catch (e) {
      console.warn('Failed reading saved result', e);
    }
  }

})();
