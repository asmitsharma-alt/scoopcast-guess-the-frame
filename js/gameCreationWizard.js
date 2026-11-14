/**
 * ═════════════════════════════════════════════════════════════════════
 * ScoopCast AAA Game Creation Wizard & Asset Preloader
 * Room setup controller: challenge selection, rounds and player profile
 * ═════════════════════════════════════════════════════════════════════
 */

(function(window) {
  'use strict';

  // ── Custom SVG Icons Library (Strict Zero-Emoji Policy) ──
  const WIZARD_ICONS = {
    popcorn: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4"/>
      <path d="M6 8 8 21h8l2-13H6Z"/>
      <line x1="10" y1="8" x2="10.5" y2="21"/>
      <line x1="14" y1="8" x2="13.5" y2="21"/>
    </svg>`,

    filmReel: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="2.5"/>
      <line x1="7" x2="7" y1="2" y2="22"/>
      <line x1="17" x2="17" y1="2" y2="22"/>
      <line x1="2" x2="22" y1="12" y2="12"/>
      <line x1="2" x2="7" y1="7" y2="7"/>
      <line x1="2" x2="7" y1="17" y2="17"/>
      <line x1="17" x2="22" y1="7" y2="7"/>
      <line x1="17" x2="22" y1="17" y2="17"/>
    </svg>`,

    clapperboard: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="20" height="14" x="2" y="7" rx="2"/>
      <path d="M2 11h20"/>
      <path d="m6 7 2 4"/>
      <path d="m12 7 2 4"/>
      <path d="m18 7 2 4"/>
    </svg>`,

    frame: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>`,

    dialogue: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <line x1="8" y1="9" x2="16" y2="9"/>
      <line x1="8" y1="13" x2="13" y2="13"/>
    </svg>`,

    eyes: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>`,

    lock: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
    </svg>`,

    check: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>`,

    cloudDownload: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/>
      <path d="M12 12v9"/>
      <path d="m8 17 4 4 4-4"/>
    </svg>`,

    user: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>`,

    sparkles: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/>
    </svg>`,

    crown: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>
    </svg>`,

    arrowRight: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>`,

    arrowLeft: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"/>
      <polyline points="12 19 5 12 12 5"/>
    </svg>`,

    close: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>`,

    share: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="18" cy="5" r="3"/>
      <circle cx="6" cy="12" r="3"/>
      <circle cx="18" cy="19" r="3"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>`,

    copy: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>`
  };

  // ── Create Room Multi-Step Wizard Controller ──
  const CreateRoomWizard = {
    currentStep: 1,
    state: {
      mode: 'cinephile', // 'popcorn' | 'cinephile' | 'director'
      sections: ['frame', 'dialogue'], // 'frame', 'dialogue', 'eyes'
      rounds: {
        frame: 7,
        dialogue: 5,
        eyes: 5
      },
      playerName: '',
      avatarUrl: ''
    },

    init() {
      // Load saved preferences if available
      const savedName = localStorage.getItem('gtf_player_name') || (typeof MultiplayerEngine !== 'undefined' ? MultiplayerEngine.playerName : '') || '';
      if (savedName) this.state.playerName = savedName;

      const savedAvatar = localStorage.getItem('gtf_player_avatar') || (typeof MultiplayerEngine !== 'undefined' ? MultiplayerEngine.playerAvatar : '') || 'https://res.cloudinary.com/xxvk1ruz/image/upload/v1789799893/scoopcast/avvtar/aman.svg';
      this.state.avatarUrl = savedAvatar;
    },

    open() {
      this.init();
      this.currentStep = 1;
      this.render();
      const modal = document.getElementById('gameCreationWizardModal');
      if (modal) {
        this._previousFocus = document.activeElement;
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('active');
        // Wait for the initially hidden dialog to become focusable.
        setTimeout(() => {
          if (modal.classList.contains('active') && !modal.contains(document.activeElement)) {
            modal.querySelector('.gw-close-btn')?.focus({ preventScroll: true });
          }
        }, 50);
        if (!this._keyboardBound) {
          this._keyboardBound = true;
          modal.addEventListener('keydown', event => {
            event.stopPropagation();
            if (event.key === 'Escape') { event.preventDefault(); this.close(); }
            if (event.key !== 'Tab') return;
            const controls = [...modal.querySelectorAll('button, input, [tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
          });
        }
        document.body.style.overflow = 'hidden';
      }
    },

    close() {
      const modal = document.getElementById('gameCreationWizardModal');
      if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        this._previousFocus?.focus();
        document.body.style.overflow = '';
      }
    },

    goToStep(stepNum) {
      if (stepNum < 1 || stepNum > 3) return;

      // Validation before leaving Step 1 (at least one challenge section must be chosen)
      if (this.currentStep === 1 && stepNum > 1) {
        if (!this.state.sections || this.state.sections.length === 0) {
          this.showNotice('Please select at least one challenge section.');
          return;
        }
      }

      // Validation before entering Step 3 (rounds between 3 and 80)
      if (stepNum >= 3) {
        const total = this.getTotalRounds();
        const liveRounds = document.getElementById('gwLiveRounds');
        if (liveRounds) liveRounds.textContent = total;
        if (total < 3) {
          this.showNotice('Minimum game length is 3 rounds.');
          return;
        }
        if (total > 80) {
          this.showNotice('Maximum game length is 80 rounds.');
          return;
        }
      }

      this.currentStep = stepNum;
      this.render();

      // Focus name input and render avatar picker when landing on Step 3
      if (this.currentStep === 3) {
        if (typeof AvatarPicker !== 'undefined') {
          const currentAvatar = this.state.avatarUrl || localStorage.getItem('gtf_player_avatar') || (typeof MultiplayerEngine !== 'undefined' ? MultiplayerEngine.playerAvatar : null) || 'https://res.cloudinary.com/xxvk1ruz/image/upload/v1789799893/scoopcast/avvtar/aman.svg';
          AvatarPicker.selectedAvatar = currentAvatar;
          AvatarPicker.updateAllPreviews();
          AvatarPicker.renderCategories('hostCategoryBar');
          AvatarPicker.renderGrid('hostAvatarGrid', 'hostLoadingIndicator');
        }
        setTimeout(() => {
          const input = document.getElementById('hostPlayerNameInput');
          if (input) {
            input.focus();
            input.select();
          }
        }, 150);
      }
    },

    nextStep() {
      this.goToStep(this.currentStep + 1);
    },

    prevStep() {
      this.goToStep(this.currentStep - 1);
    },

    // ── STEP 1: Game Sections Multi-Select ──
    toggleSection(sectionKey) {
      const idx = this.state.sections.indexOf(sectionKey);
      if (idx > -1) {
        // Prevent deselecting if it's the last selected section
        if (this.state.sections.length === 1) {
          this.showNotice('At least one challenge section is required.');
          return;
        }
        this.state.sections.splice(idx, 1);
      } else {
        this.state.sections.push(sectionKey);
      }
      this.renderStep1();
      this.renderStep2();
    },

    // ── STEP 3: Round Configuration ──
    setSectionRounds(sectionKey, amount) {
      const maxPerSec = sectionKey === 'eyes' ? 10 : 40;
      let val = Number(amount);
      if (isNaN(val) || val < 1) {
        val = 1;
      } else if (val > maxPerSec) {
        this.showNotice(`⚠️ Maximum rounds for ${sectionKey === 'eyes' ? 'Guess The Eyes' : 'this section'} is ${maxPerSec}. Reset to ${maxPerSec}.`);
        val = maxPerSec;
      }
      this.state.rounds[sectionKey] = val;
      const inputEl = document.getElementById(`gwRoundInput-${sectionKey}`);
      if (inputEl) {
        inputEl.value = val;
        this.updateRoundsSummary();
      } else {
        this.renderStep2();
      }
    },

    adjustSectionRounds(sectionKey, delta) {
      const current = this.state.rounds[sectionKey] || 5;
      const maxPerSec = sectionKey === 'eyes' ? 10 : 40;
      const target = current + delta;
      if (target > maxPerSec) {
        this.showNotice(`⚠️ Maximum rounds for ${sectionKey === 'eyes' ? 'Guess The Eyes' : 'this section'} is ${maxPerSec}.`);
        return;
      }
      if (target < 1) {
        return;
      }
      this.state.rounds[sectionKey] = target;
      const inputEl = document.getElementById(`gwRoundInput-${sectionKey}`);
      if (inputEl) {
        inputEl.value = target;
        this.updateRoundsSummary();
      } else {
        this.renderStep2();
      }
    },

    handleRoundInput(sectionKey, inputEl) {
      if (!inputEl) return;
      const maxPerSec = sectionKey === 'eyes' ? 10 : 40;
      const raw = inputEl.value;

      // Allow empty while user is actively typing / backspacing
      if (raw === '' || raw === null) {
        return;
      }

      const val = parseInt(raw, 10);
      if (isNaN(val)) return;

      if (val > maxPerSec) {
        this.showNotice(`⚠️ Maximum rounds for ${sectionKey === 'eyes' ? 'Guess The Eyes' : 'this section'} is ${maxPerSec}. Fallback to ${maxPerSec} applied.`);
        inputEl.value = maxPerSec;
        this.state.rounds[sectionKey] = maxPerSec;
        inputEl.classList.add('fallback-warning');
        setTimeout(() => inputEl.classList.remove('fallback-warning'), 400);
      } else if (val < 1) {
        this.state.rounds[sectionKey] = 1;
      } else {
        this.state.rounds[sectionKey] = val;
      }

      this.updateRoundsSummary();
    },

    handleRoundBlur(sectionKey, inputEl) {
      if (!inputEl) return;
      const maxPerSec = sectionKey === 'eyes' ? 10 : 40;
      let val = parseInt(inputEl.value, 10);

      if (isNaN(val) || val < 1) {
        val = 1;
        inputEl.value = 1;
      } else if (val > maxPerSec) {
        this.showNotice(`⚠️ Maximum rounds for ${sectionKey === 'eyes' ? 'Guess The Eyes' : 'this section'} is ${maxPerSec}. Fallback to ${maxPerSec} applied.`);
        val = maxPerSec;
        inputEl.value = maxPerSec;
        inputEl.classList.add('fallback-warning');
        setTimeout(() => inputEl.classList.remove('fallback-warning'), 400);
      }

      this.state.rounds[sectionKey] = val;
      this.updateRoundsSummary();
    },

    updateRoundsSummary() {
      const total = this.getTotalRounds();
      const liveRounds = document.getElementById('gwLiveRounds');
      if (liveRounds) liveRounds.textContent = total;
      const isValid = total >= 3 && total <= 80;

      const countEl = document.getElementById('gwSummaryTotalCount');
      if (countEl) countEl.textContent = total;

      const msgEl = document.getElementById('gwRoundsValidationMsg');
      if (msgEl) {
        msgEl.style.color = isValid ? 'var(--wizard-text-muted, #4B5563)' : '#EF4444';
        msgEl.textContent = isValid ? 'Min 3 rounds • Max 80 rounds' : (total < 3 ? 'Requires at least 3 rounds' : 'Exceeds maximum 80 rounds');
      }

      this.updateNavigationButtons();
    },

    getTotalRounds() {
      return this.state.sections.reduce((acc, sec) => acc + (this.state.rounds[sec] || 0), 0);
    },

    // ── STEP 4: Player Profile ──
    setPlayerName(name) {
      this.state.playerName = (name || '').trim();
    },

    // ── STEP 5: Create Lobby & Lock Configuration ──
    async enterLobby() {
      const nameInput = document.getElementById('hostPlayerNameInput');
      const enteredName = (nameInput && nameInput.value.trim()) || this.state.playerName || (typeof MultiplayerEngine !== 'undefined' ? MultiplayerEngine.playerName : '') || 'Player';

      const selectedAvatar = (typeof AvatarPicker !== 'undefined' ? AvatarPicker.selectedAvatar : null) || this.state.avatarUrl || localStorage.getItem('gtf_player_avatar') || 'https://res.cloudinary.com/xxvk1ruz/image/upload/v1789799893/scoopcast/avvtar/aman.svg';

      this.state.playerName = enteredName;
      this.state.avatarUrl = selectedAvatar;

      localStorage.setItem('gtf_player_name', enteredName);
      localStorage.setItem('gtf_player_avatar', selectedAvatar);

      if (typeof MultiplayerEngine !== 'undefined') {
        MultiplayerEngine.playerName = enteredName;
        MultiplayerEngine.playerAvatar = selectedAvatar;
      }

      const totalRounds = this.getTotalRounds();
      if (totalRounds < 3 || totalRounds > 80) {
        this.showNotice('Please ensure total rounds are between 3 and 80.');
        this.goToStep(2);
        return;
      }

      const submitBtn = document.getElementById('gwEnterLobbyBtn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `${WIZARD_ICONS.cloudDownload} <span>Creating Lobby...</span>`;
      }

      try {
        // Delegate to MultiplayerEngine (desktop) or GameClient (mobile/android)
        if (typeof MultiplayerEngine !== 'undefined' && MultiplayerEngine.createRoomFromWizard) {
          await MultiplayerEngine.createRoomFromWizard({
            mode: this.state.mode,
            sections: [...this.state.sections],
            rounds: { ...this.state.rounds },
            totalRounds: totalRounds,
            playerName: enteredName,
            avatar: selectedAvatar
          });
        } else if (typeof GameClient !== 'undefined' && GameClient.createRoomFromWizard) {
          await GameClient.createRoomFromWizard({
            mode: this.state.mode,
            sections: [...this.state.sections],
            rounds: { ...this.state.rounds },
            totalRounds: totalRounds,
            playerName: enteredName,
            avatar: selectedAvatar
          });
        }
        this.close();
      } catch (err) {
        console.error('[CreateRoomWizard] Error creating room:', err);
        this.showNotice('Failed to create lobby: ' + (err.message || 'Server offline. Try again.'));
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>CREATE ROOM</span> ${WIZARD_ICONS.arrowRight}`;
        }
      }
    },

    showNotice(message) {
      let toast = document.getElementById('gwToastNotice');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'gwToastNotice';
        toast.className = 'gw-toast';
        document.body.appendChild(toast);
      }
      toast.innerHTML = `<span style="color:var(--wizard-accent-gold);">${WIZARD_ICONS.lock}</span> <span>${message}</span>`;
      toast.classList.add('active');
      clearTimeout(toast._timeout);
      toast._timeout = setTimeout(() => {
        toast.classList.remove('active');
      }, 3200);
    },

    // ── Render Methods ──
    render() {
      this.renderStepper();
      this.renderStep1();
      this.renderStep2();
      this.renderStep3();
      this.updateNavigationButtons();
    },

    renderStepper() {
      for (let i = 1; i <= 3; i++) {
        const node = document.getElementById(`gwStepNode-${i}`);
        const label = document.getElementById(`gwStepLabel-${i}`);
        const pane = document.getElementById(`gwStepPane-${i}`);

        if (node) {
          node.classList.remove('active', 'completed');
          node.setAttribute('aria-current', i === this.currentStep ? 'step' : 'false');
          if (i === this.currentStep) node.classList.add('active');
          else if (i < this.currentStep) node.classList.add('completed');
        }

        if (label) {
          label.classList.toggle('active', i === this.currentStep);
        }

        if (pane) {
          pane.classList.toggle('active', i === this.currentStep);
        }
      }
    },

    // Step 1: Challenge Categories
    renderStep1() {
      const sections = ['frame', 'dialogue', 'eyes'];
      sections.forEach(sec => {
        const card = document.getElementById(`gwSecCard-${sec}`);
        if (!card) return;
        const isSelected = this.state.sections.includes(sec);
        card.classList.toggle('selected', isSelected);
        card.setAttribute('aria-pressed', String(isSelected));
        const art = card.querySelector('.gw-sec-art');
        if (art) art.innerHTML = WIZARD_ICONS[sec];
      });

      const countBadge = document.getElementById('gwSelectedSectionsCount');
      if (countBadge) {
        countBadge.textContent = `${this.state.sections.length} OF 3 SELECTED`;
      }
    },

    // Step 2: Rounds Configuration
    renderStep2() {
      const container = document.getElementById('gwRoundsContainer');
      if (!container) return;

      const secMeta = {
        frame: { name: 'FRAMES', icon: WIZARD_ICONS.frame },
        dialogue: { name: 'DIALOGUES', icon: WIZARD_ICONS.dialogue },
        eyes: { name: 'EYES', icon: WIZARD_ICONS.eyes }
      };

      const html = this.state.sections.map(secKey => {
        const meta = secMeta[secKey];
        const currentCount = this.state.rounds[secKey] || 5;
        const maxPerSec = secKey === 'eyes' ? 10 : 40;

        return `
          <div class="gw-round-row-card">
            <div class="gw-round-row-left">
              <span class="gw-sec-icon-wrap" style="width:44px;height:44px;border-radius:10px;">
                ${meta.icon}
              </span>
              <span class="gw-round-name-group"><span class="gw-round-sec-name">${meta.name}</span><small>1–${maxPerSec} rounds</small></span>
            </div>

            <div class="gw-round-stepper-wrap">
              <button type="button" class="gw-step-btn" onclick="CreateRoomWizard.adjustSectionRounds('${secKey}', -1)" aria-label="Decrease ${meta.name.toLowerCase()} rounds">−</button>
              <input
                type="number"
                id="gwRoundInput-${secKey}"
                class="gw-stepper-val gw-stepper-input"
                aria-label="${meta.name.toLowerCase()} rounds"
                value="${currentCount}"
                min="1"
                max="${maxPerSec}"
                inputmode="numeric"
                pattern="[0-9]*"
                title="Click to write rounds (Max ${maxPerSec})"
                onclick="this.select()"
                onfocus="this.select()"
                oninput="CreateRoomWizard.handleRoundInput('${secKey}', this)"
                onblur="CreateRoomWizard.handleRoundBlur('${secKey}', this)"
                onkeydown="if(event.key==='Enter'){this.blur();}"
              />
              <button type="button" class="gw-step-btn" onclick="CreateRoomWizard.adjustSectionRounds('${secKey}', 1)" aria-label="Increase ${meta.name.toLowerCase()} rounds">+</button>
            </div>
          </div>
        `;
      }).join('');

      const total = this.getTotalRounds();
      const liveRounds = document.getElementById('gwLiveRounds');
      if (liveRounds) liveRounds.textContent = total;
      const isValid = total >= 3 && total <= 80;

      container.innerHTML = html + `
        <div class="gw-rounds-summary-bar">
          <div class="gw-summary-text-group">
            <span class="gw-summary-label">TOTAL ROUNDS</span>
            <span id="gwRoundsValidationMsg" style="font-size:11px; font-weight:900; color:${isValid ? 'var(--wizard-text-muted)' : '#ef4444'};">
              ${isValid ? 'Min 3 rounds • Max 80 rounds' : (total < 3 ? 'Requires at least 3 rounds' : 'Exceeds maximum 80 rounds')}
            </span>
          </div>
          <span class="gw-summary-count" id="gwSummaryTotalCount">${total}</span>
        </div>
      `;
    },

    // Step 3: Player Profile & Avatar Studio
    renderStep3() {
      const nameInput = document.getElementById('hostPlayerNameInput');
      if (nameInput) {
        const saved = this.state.playerName || localStorage.getItem('gtf_player_name') || (typeof MultiplayerEngine !== 'undefined' ? MultiplayerEngine.playerName : '');
        if (saved && (!nameInput.value || !nameInput.value.trim())) {
          nameInput.value = saved;
        }
        this.state.playerName = (nameInput.value || '').trim();
      }

      if (typeof AvatarPicker !== 'undefined') {
        const currentAvatar = this.state.avatarUrl || localStorage.getItem('gtf_player_avatar') || (typeof MultiplayerEngine !== 'undefined' ? MultiplayerEngine.playerAvatar : null) || 'https://res.cloudinary.com/xxvk1ruz/image/upload/v1789799893/scoopcast/avvtar/aman.svg';
        AvatarPicker.selectedAvatar = currentAvatar;
        AvatarPicker.updateAllPreviews();
        AvatarPicker.renderCategories('hostCategoryBar');
        AvatarPicker.renderGrid('hostAvatarGrid', 'hostLoadingIndicator');
      }
    },

    updateNavigationButtons() {
      const prevBtn = document.getElementById('gwPrevBtn');
      const nextBtn = document.getElementById('gwNextBtn');
      const enterBtn = document.getElementById('gwEnterLobbyBtn');
      const spacer = document.querySelector('.gw-footer-spacer');

      if (prevBtn) {
        prevBtn.style.display = this.currentStep > 1 ? 'inline-flex' : 'none';
      }

      if (spacer) {
        spacer.style.display = this.currentStep > 1 ? 'none' : 'block';
      }

      if (nextBtn) {
        nextBtn.style.display = this.currentStep < 3 ? 'inline-flex' : 'none';
        if (this.currentStep === 2) {
          const total = this.getTotalRounds();
          nextBtn.disabled = total < 3 || total > 80;
        } else {
          nextBtn.disabled = false;
        }
      }

      if (enterBtn) {
        enterBtn.style.display = this.currentStep === 3 ? 'inline-flex' : 'none';
      }
    }
  };

  // ── AAA High-Speed Client Asset Preloader & Verifier ──
  const AssetPreloader = {
    isPreloading: false,
    verifiedCount: 0,
    totalAssets: 0,
    failedCount: 0,

    optimizeUrl(url) {
      if (!url || typeof url !== 'string') return url;
      if (url.includes('res.cloudinary.com') && url.includes('/upload/') && !url.includes('/upload/f_auto,q_auto/') && !url.endsWith('.svg')) {
        return url.replace('/upload/', '/upload/f_auto,q_auto/');
      }
      return url;
    },

    async preloadRoomAssets(playlist, onProgress) {
      if (!Array.isArray(playlist) || playlist.length === 0) {
        if (onProgress) onProgress(100, 'ready');
        return true;
      }

      this.isPreloading = true;
      this.verifiedCount = 0;
      this.failedCount = 0;

      const seenUrls = new Set();
      const assetUrls = [];

      playlist.forEach(item => {
        if (!item) return;
        // Text dialogue rounds do not require any image asset downloads
        if (item.type !== 'dialogue') {
          if (item.content && typeof item.content === 'string' && (item.content.startsWith('http') || item.content.startsWith('/') || item.content.startsWith('data:'))) {
            const optUrl = this.optimizeUrl(item.content);
            if (!seenUrls.has(optUrl)) {
              seenUrls.add(optUrl);
              assetUrls.push({ url: optUrl, type: item.type || 'image' });
            }
          }
          if (item.revealContent && typeof item.revealContent === 'string' && (item.revealContent.startsWith('http') || item.revealContent.startsWith('/') || item.revealContent.startsWith('data:'))) {
            const optReveal = this.optimizeUrl(item.revealContent);
            if (!seenUrls.has(optReveal)) {
              seenUrls.add(optReveal);
              assetUrls.push({ url: optReveal, type: 'image' });
            }
          }
        }
        if (item.audioUrl && typeof item.audioUrl === 'string' && !seenUrls.has(item.audioUrl)) {
          seenUrls.add(item.audioUrl);
          assetUrls.push({ url: item.audioUrl, type: 'audio' });
        }
      });

      if (assetUrls.length === 0) {
        this.isPreloading = false;
        if (onProgress) onProgress(100, 'ready');
        return true;
      }

      this.totalAssets = assetUrls.length;
      if (onProgress) onProgress(10, 'downloading');

      // High-concurrency worker pool (up to 12 parallel requests via HTTP/2 multiplexing)
      const CONCURRENCY = Math.min(12, assetUrls.length);
      let currentIndex = 0;
      let completedCount = 0;

      const runWorker = async () => {
        while (currentIndex < assetUrls.length) {
          const idx = currentIndex++;
          const targetItem = assetUrls[idx];
          await this.verifySingleAsset(targetItem);
          completedCount++;
          const progress = Math.min(98, Math.round(10 + (completedCount / this.totalAssets) * 88));
          if (onProgress) onProgress(progress, progress >= 90 ? 'verifying' : 'downloading');
        }
      };

      const workers = Array.from({ length: CONCURRENCY }, () => runWorker());
      await Promise.allSettled(workers);

      this.isPreloading = false;
      if (onProgress) onProgress(100, 'ready');
      return true;
    },

    verifySingleAsset(item) {
      return new Promise(resolve => {
        if (item.type === 'audio') {
          const audio = new Audio();
          audio.preload = 'auto';
          audio.oncanplaythrough = () => { this.verifiedCount++; resolve(true); };
          audio.onerror = () => { this.failedCount++; resolve(false); };
          audio.src = item.url;
        } else {
          const img = new Image();
          img.decoding = 'async';
          img.fetchPriority = 'high';
          img.onload = async () => {
            try {
              if (typeof img.decode === 'function') await img.decode();
            } catch(e) {}
            this.verifiedCount++;
            resolve(true);
          };
          img.onerror = () => {
            this.failedCount++;
            resolve(false);
          };
          img.src = item.url;
        }
      });
    }
  };

  // Expose to window
  window.WIZARD_ICONS = WIZARD_ICONS;
  window.CreateRoomWizard = CreateRoomWizard;
  window.AssetPreloader = AssetPreloader;

})(window);
