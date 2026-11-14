// Scoopcast Realtime Multiplayer Client for Android (Neobrutalist Mobile)
// Powered by Colyseus Authoritative Game Server

/* ══════════════════════════════════════════════════════════════════
   NETWORK SECURITY & CRYPTOGRAPHIC SIGNATURES
   ══════════════════════════════════════════════════════════════════ */
const NetworkSecurity = {
  _secretKey: 'GTF_PROD_SEC_KEY_9921#*!',
  _rateLimits: {},

  getRoomTopic(roomCode) {
    if (!roomCode) return 'gtf_sec_v2/default';
    const code = String(roomCode).toUpperCase().trim();
    let hash = 0x811c9dc5;
    const seed = this._secretKey + ':' + code;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    const hex = (hash >>> 0).toString(16).padStart(8, '0');
    return 'gtf_sec_v2/' + hex + '_' + code;
  },

  getTopicHash(roomCode) {
    const t = this.getRoomTopic(roomCode);
    return t.replace(/[^a-zA-Z0-9_]/g, '_');
  },

  generateToken(roomCode, playerId, isHost) {
    const code = String(roomCode || '').toUpperCase().trim();
    const pid = String(playerId || '').trim();
    const role = isHost ? '1' : '0';
    const ts = Date.now().toString(36);
    const payload = code + '|' + pid + '|' + role + '|' + ts;
    let hash = 0x811c9dc5;
    const input = this._secretKey + '|' + payload;
    for (let i = 0; i < input.length; i++) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    const sig = (hash >>> 0).toString(16).padStart(8, '0');
    return payload + '|' + sig;
  },

  validateIncomingMessage(msg, currentRoomCode) {
    if (!msg || typeof msg !== 'object') return false;
    const msgCode = String(msg.roomCode || '').trim().toUpperCase();
    const expectedCode = String(currentRoomCode || '').trim().toUpperCase();
    if (msgCode !== expectedCode) return false;
    return true;
  }
};

/* ══════════════════════════════════════════════════════════════════
   SMART FUZZY MATCHER (Identical to Desktop)
   ══════════════════════════════════════════════════════════════════ */
const FuzzyMatcher = {
  STOP_WORDS: new Set([
    // English articles, prepositions, pronouns, auxiliaries
    'the', 'a', 'an', 'and', 'or', 'but', 'nor', 'for', 'yet', 'so',
    'in', 'on', 'at', 'to', 'by', 'of', 'off', 'up', 'out', 'over', 'into', 'with', 'from', 'as', 'down', 'about', 'under', 'between', 'through', 'after', 'before', 'without', 'against', 'during', 'around', 'among',
    'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did',
    'it', 'its', 'this', 'that', 'these', 'those', 'there', 'here',
    'i', 'you', 'he', 'she', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'our', 'their',
    'what', 'which', 'who', 'whom', 'whose', 'why', 'where', 'when', 'how',
    'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such',
    'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must',
    'not', 'no', 'yes', 'just', 'too', 'very', 'really',
    // Media, cinema, and game fillers
    'movie', 'film', 'cinema', 'frame', 'guess', 'scene', 'part', 'chapter', 'season', 'episode', 'show', 'series', 'star', 'actor', 'actress',
    // Common conversational fillers
    'think', 'know', 'maybe', 'probably', 'sure', 'name',
    // Common Hindi / Hinglish connectives & particles
    'ka', 'ki', 'ke', 'ko', 'se', 'me', 'mein', 'par', 'aur', 'ya', 'ek', 'do', 'hai', 'hain', 'tha', 'thi', 'the', 'ye', 'yeh', 'woh', 'hum', 'tum', 'aap', 'wala', 'wali', 'wale', 'na',
    // Standalone numbers & numerals
    '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'i', 'ii', 'iii', 'iv', 'v'
  ]),

  normalize(text) {
    if (!text) return '';
    let t = String(text).toLowerCase();
    t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    t = t.replace(/\(\d{4}\)|\b\d{4}\b/g, '');
    t = t.replace(/&/g, ' and ');
    t = t.replace(/[^\w\s]/g, ' ');
    t = t.replace(/^(the|a|an|el|la|le|les)\s+/i, '').trim();
    t = t.replace(/\s+/g, ' ').trim();
    return t;
  },

  levenshtein(s1, s2) {
    if (s1.length < s2.length) return this.levenshtein(s2, s1);
    if (s2.length === 0) return s1.length;
    let prev = [];
    for (let i = 0; i <= s2.length; i++) prev[i] = i;
    for (let i = 0; i < s1.length; i++) {
      let curr = [i + 1];
      for (let j = 0; j < s2.length; j++) {
        let ins = prev[j + 1] + 1;
        let del = curr[j] + 1;
        let sub = prev[j] + (s1[i] === s2[j] ? 0 : 1);
        curr[j + 1] = Math.min(ins, del, sub);
      }
      prev = curr;
    }
    return prev[s2.length];
  },

  canonicalWord(w) {
    if (!w) return '';
    if (w.length >= 4 && w.endsWith('s') && !w.endsWith('ss')) {
      return w.slice(0, -1);
    }
    return w;
  },

  /**
   * Ultra-lenient single-word matcher with adaptive typo tolerance and prefix matching.
   */
  isWordMatch(w1, w2) {
    if (!w1 || !w2) return false;
    w1 = w1.toLowerCase().trim();
    w2 = w2.toLowerCase().trim();
    if (w1 === w2) return true;

    if (this.STOP_WORDS.has(w1) || this.STOP_WORDS.has(w2)) return false;
    if (/^\d+$/.test(w1) || /^\d+$/.test(w2)) return false;
    if (w1.length < 3 || w2.length < 3) return false;

    const c1 = this.canonicalWord(w1);
    const c2 = this.canonicalWord(w2);
    if (c1 === c2) return true;

    const deDup = (s) => s.replace(/(.)\1+/g, '$1');
    const d1 = deDup(c1);
    const d2 = deDup(c2);
    if (d1 === d2) return true;

    const maxLen = Math.max(c1.length, c2.length);
    const minLen = Math.min(c1.length, c2.length);
    const lenDiff = Math.abs(c1.length - c2.length);

    if (minLen >= 5 && minLen / maxLen >= 0.8) {
      if (c1.startsWith(c2) || c2.startsWith(c1)) return true;
      if (d1.startsWith(d2) || d2.startsWith(d1)) return true;
    }

    // Short words (<= 4 chars): 0 typos allowed
    if (maxLen <= 4) {
      return false;
    }

    // Medium words (5 to 7 chars): max 1 typo, length diff <= 1
    if (maxLen <= 7) {
      if (lenDiff > 1) return false;
      return this.levenshtein(c1, c2) <= 1 || this.levenshtein(d1, d2) <= 1;
    }

    // Long words (8+ chars): max 2 typos, length diff <= 2
    if (lenDiff > 2) return false;
    return this.levenshtein(c1, c2) <= 2 || this.levenshtein(d1, d2) <= 2;
  },

  getSignificantWords(normalizedStr) {
    if (!normalizedStr) return [];
    const words = normalizedStr.split(/[\s\-:]+/)
      .map(w => w.trim())
      .filter(w => w.length >= 3 && !this.STOP_WORDS.has(w) && !/^\d+$/.test(w));
    
    const result = [...words];
    for (let i = 0; i < words.length - 1; i++) {
      const combined = words[i] + words[i + 1];
      if (combined.length >= 5 && !result.includes(combined)) {
        result.push(combined);
      }
    }
    return result;
  },

  isMatch(guess, answer) {
    if (!guess || !answer) return false;
    const nGuess = this.normalize(guess);
    const nAns = this.normalize(answer);
    if (!nGuess || !nAns) return false;

    // 1. Exact normalized match
    if (nGuess === nAns) return true;

    // 2. Direct compact comparison without spaces
    const compactGuess = nGuess.replace(/\s+/g, '');
    const compactAns = nAns.replace(/\s+/g, '');
    if (compactGuess === compactAns) return true;
    if (Math.abs(compactGuess.length - compactAns.length) <= 2) {
      const cDist = this.levenshtein(compactGuess, compactAns);
      if (compactAns.length <= 6 && cDist <= 1) return true;
      if (compactAns.length > 6 && cDist <= 2) return true;
    }

    // 3. Whole-string Levenshtein distance
    const lenDiff = Math.abs(nGuess.length - nAns.length);
    if (lenDiff <= 2) {
      const dist = this.levenshtein(nGuess, nAns);
      if (nAns.length <= 5) {
        if (dist <= 1) return true;
      } else if (nAns.length <= 8) {
        if (dist <= 1) return true;
      } else if (nAns.length <= 15) {
        if (dist <= 2) return true;
      } else {
        if (dist <= 3) return true;
      }
    }

    // 4. Subtitle handling
    if (answer.includes(':') || answer.includes(' - ') || answer.includes('–')) {
      const parts = answer.split(/[:–]|\s-\s/).map(p => this.normalize(p)).filter(Boolean);
      for (const part of parts) {
        if (part.length >= 3) {
          if (nGuess === part) return true;
          const compactPart = part.replace(/\s+/g, '');
          if (compactGuess === compactPart) return true;
          if (Math.abs(compactGuess.length - compactPart.length) <= 1 && this.levenshtein(compactGuess, compactPart) <= 1) return true;
          if (Math.abs(nGuess.length - part.length) <= 1 && this.levenshtein(nGuess, part) <= 1) return true;
        }
      }
    }

    const ansSigWords = this.getSignificantWords(nAns);
    const rawAnsWords = String(answer).toLowerCase().split(/[\s\-:\(\)\/\.\_]+/).filter(w => w.length >= 3 && !this.STOP_WORDS.has(w) && !/^\d+$/.test(w));
    for (const rw of rawAnsWords) {
      if (!ansSigWords.includes(rw)) ansSigWords.push(rw);
    }

    const guessTokens = nGuess.split(/[\s\-:\(\)\/\.\_]+/).map(w => w.trim()).filter(Boolean);
    const validGuessWords = guessTokens.filter(t => t.length >= 3 && !this.STOP_WORDS.has(t) && !/^\d+$/.test(t));

    if (ansSigWords.length === 0 || validGuessWords.length === 0) {
      return nGuess === nAns || compactGuess === compactAns;
    }

    // 5. Word-level matching:
    // Case A: Single-word guess
    if (validGuessWords.length === 1) {
      const singleWord = validGuessWords[0];
      for (const aw of ansSigWords) {
        if (this.isWordMatch(singleWord, aw)) {
          return true;
        }
      }
    } else {
      // Case B: Multi-word guess
      let matchCount = 0;
      for (const gw of validGuessWords) {
        let matched = false;
        for (const aw of ansSigWords) {
          if (this.isWordMatch(gw, aw)) {
            matched = true;
            break;
          }
        }
        if (matched) matchCount++;
      }
      if (matchCount > 0 && (matchCount / validGuessWords.length) >= 0.7) {
        return true;
      }
    }

    return false;
  },

  // Deprecated: Warning mechanism removed per user directive. Always returns false.
  isCloseMatch(guess, answer) {
    return false;
  }
};

/* ══════════════════════════════════════════════════════════════════
   GAME SECTIONS & MEDIA DATABASE (Identical to Desktop)
   ══════════════════════════════════════════════════════════════════ */
const GAME_SECTIONS = [
  {
    id: 1,
    name: 'Guess the Frame',
    frames: [
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878354/imdb-top500-frame-quiz/frame_0001.jpg", answer: "THE SHAWSHANK REDEMPTION", year: "1994", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878459/imdb-top500-frame-quiz/frame_0002.jpg", answer: "THE GODFATHER", year: "1972", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878354/imdb-top500-frame-quiz/frame_0003.jpg", answer: "THE DARK KNIGHT", year: "2008", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878354/imdb-top500-frame-quiz/frame_0004.jpg", answer: "THE LORD OF THE RINGS: THE RETURN OF THE KING", year: "2003", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878545/imdb-top500-frame-quiz/frame_0006.jpg", answer: "THE GODFATHER PART II", year: "1974", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878354/imdb-top500-frame-quiz/frame_0008.jpg", answer: "THE LORD OF THE RINGS: THE FELLOWSHIP OF THE RING", year: "2001", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878545/imdb-top500-frame-quiz/frame_0009.jpg", answer: "INCEPTION", year: "2010", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878354/imdb-top500-frame-quiz/frame_0010.jpg", answer: "FIGHT CLUB", year: "1999", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878354/imdb-top500-frame-quiz/frame_0011.jpg", answer: "FORREST GUMP", year: "1994", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878575/imdb-top500-frame-quiz/frame_0012.jpg", answer: "PULP FICTION", year: "1994", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878576/imdb-top500-frame-quiz/frame_0013.jpg", answer: "THE LORD OF THE RINGS: THE TWO TOWERS", year: "2002", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878576/imdb-top500-frame-quiz/frame_0015.jpg", answer: "INTERSTELLAR", year: "2014", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878576/imdb-top500-frame-quiz/frame_0017.jpg", answer: "STAR WARS: EPISODE V - THE EMPIRE STRIKES BACK", year: "1980", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878576/imdb-top500-frame-quiz/frame_0018.jpg", answer: "GOODFELLAS", year: "1990", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790881309/imdb-top500-frame-quiz/frame_0019.jpg", answer: "SEVEN", year: "1995", tag: "classic" },
            { type: "image", content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790878576/imdb-top500-frame-quiz/frame_0020.jpg", answer: "THE SILENCE OF THE LAMBS", year: "1991", tag: "classic" }
          ]
  },
  {
    id: 2,
    name: 'Guess the Dialogue',
    frames: [
      { type: 'dialogue', dialogue: "Say hello to my little friend!", answer: "SCARFACE", year: "1983", tag: 'classic' },
      { type: 'dialogue', dialogue: "Some people just want to watch the world burn.", answer: "THE DARK KNIGHT", year: "2008", tag: 'classic' },
      { type: 'dialogue', dialogue: "I don't want to kill you. I don't want to hurt you. I don't want your life.", answer: "CAPTAIN AMERICA: THE WINTER SOLDIER", year: "2014", tag: 'classic' },
      { type: 'dialogue', dialogue: "I drink your milkshake!", answer: "THERE WILL BE BLOOD", year: "2007", tag: 'classic' },
      { type: 'dialogue', dialogue: "What we do in life echoes in eternity.", answer: "GLADIATOR", year: "2000", tag: 'classic' },
      { type: 'dialogue', dialogue: "The city is flying, we're fighting an army of robots, and I have a bow and arrow. None of this makes sense.", answer: "AVENGERS: AGE OF ULTRON", year: "2015", tag: 'classic' },
      { type: 'dialogue', dialogue: "Tareekh pe tareekh.", answer: "DAMINI", year: "1993", tag: 'classic' },
      { type: 'dialogue', dialogue: "Aap purush hi nahi, mahapurush hain.", answer: "ANDAZ APNA APNA", year: "1994", tag: 'classic' },
      { type: 'dialogue', dialogue: "Rishte mein toh hum tumhare baap lagte hain.", answer: "SHAHENSHAH", year: "1988", tag: 'classic' },
      { type: 'dialogue', dialogue: "Insaan ko dibbe mein sirf tab hona chahiye jab woh mar chuka ho.", answer: "ZINDAGI NA MILEGI DOBARA", year: "2011", tag: 'classic' }
    ]
  },
  {
    id: 3,
    name: 'Guess the Eye',
    frames: [
      { type: 'eye', content: '/GUESSTHEEYES/Bhuvan Bam copy.webp', revealContent: '/GUESSTHEEYES/Bhuvan Bam.webp', answer: 'BHUVAN BAM', year: '', tag: 'new' },
      { type: 'eye', content: '/GUESSTHEEYES/Daisy Edgar-Jones copy.webp', revealContent: '/GUESSTHEEYES/Daisy Edgar-Jones.webp', answer: 'DAISY EDGAR-JONES', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Dakota Johnson copy.webp', revealContent: '/GUESSTHEEYES/Dakota Johnson.webp', answer: 'DAKOTA JOHNSON', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Dulquer Salmaan copy.webp', revealContent: '/GUESSTHEEYES/Dulquer Salmaan.webp', answer: 'DULQUER SALMAAN', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Elle Fanning copy.webp', revealContent: '/GUESSTHEEYES/Elle Fanning.webp', answer: 'ELLE FANNING', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/kiccha Sudeep copy.webp', revealContent: '/GUESSTHEEYES/kiccha Sudeep.webp', answer: 'KICCHA SUDEEP', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Kyle Chandler copy.webp', revealContent: '/GUESSTHEEYES/Kyle Chandler.webp', answer: 'KYLE CHANDLER', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Robert Pattinson copy.webp', revealContent: '/GUESSTHEEYES/Robert Pattinson.webp', answer: 'ROBERT PATTINSON', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Salma Hayek copy.webp', revealContent: '/GUESSTHEEYES/Salma Hayek.webp', answer: 'SALMA HAYEK', year: '', tag: 'classic' },
      { type: 'eye', content: '/GUESSTHEEYES/Sophie Turner copy.webp', revealContent: '/GUESSTHEEYES/Sophie Turner.webp', answer: 'SOPHIE TURNER', year: '', tag: 'new' }
    ]
  }
];

// Dynamic frames are authoritative on the Colyseus server.
// The server delivers only the exact match frames needed for the session upon match creation/start.
// Do NOT download all 2,913 frames in the client lobby.

/* ══════════════════════════════════════════════════════════════════
   UNIFIED REALTIME GAME CLIENT (ANDROID MOBILE ENGINE - COLYSEUS)
   ══════════════════════════════════════════════════════════════════ */
const GameClient = {
  colyseusClient: null,
  colyseusRoom: null,
  playerId: '',
  playerName: 'Cinephile',
  playerAvatar: 'aman',
  roomCode: '',
  roomId: '',
  isHost: false,
  isConnected: false,
  hasJoinedAck: false,
  isJoining: false,
  isMatchActive: false,
  isRoundFinished: false,

  players: [],
  hostSettings: {
    category: 'all',
    roundsByMode: { frames: 20, eyes: 10, dialogue: 10 },
    rounds: 40,
    timer: 30,
    weeklyOnly: false
  },
  currentPlaylist: [],
  currentPlayIndex: -1,
  currentClientFrame: null,
  currentRoundWinners: [],
  currentMaskedHint: '',
  currentFrame: null,
  hasGuessedThisRound: false,
  hasUsedHintThisRound: false,

  timerRemaining: 30,
  timerInterval: null,
  revealTimerInterval: null,
  pendingRejoinSession: null,

  init() {
    let savedId = localStorage.getItem('gtf_m_player_id');
    if (!savedId) {
      savedId = 'p_m_' + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-3);
      localStorage.setItem('gtf_m_player_id', savedId);
    }
    this.playerId = savedId;
    this.playerName = localStorage.getItem('gtf_m_name') || 'Cinephile';
    this.playerAvatar = localStorage.getItem('gtf_m_avatar') || 'aman';
    this.prewarmServer();

    if (typeof MediaCache !== 'undefined' && MediaCache.preloadCatalog) {
      MediaCache.preloadCatalog();
    }

    // Host Migration on actual tab unload (do not trigger on temporary pagehide/backgrounding)
    const handleLeave = () => {
      if (this.colyseusRoom && this.isHost) {
        try {
          this.colyseusRoom.send("host_leaving");
          if (this.colyseusRoom.state && this.colyseusRoom.state.phase === 'lobby') {
            this.colyseusRoom.leave(true);
          }
        } catch (e) {}
      }
    };
    window.addEventListener('beforeunload', handleLeave);
  },

  getColyseusEndpoint() {
    const urlParams = new URLSearchParams(window.location.search);
    const param = urlParams.get('colyseus');
    if (param) return param;

    const host = window.location.hostname;
    const isLocal = !host || host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host.startsWith('192.168.') || host.startsWith('10.') || urlParams.has('local');

    if (isLocal) {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${proto}//${host || 'localhost'}:2567`;
    }

    const saved = localStorage.getItem('gtf_colyseus_url');
    if (saved) return saved;

    return 'wss://guess-the-frame-colyseus.onrender.com';
  },

  getHttpEndpoint() {
    const urlParams = new URLSearchParams(window.location.search);
    const param = urlParams.get('colyseus_http');
    if (param) return param;

    const host = window.location.hostname;
    const isLocal = !host || host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host.startsWith('192.168.') || host.startsWith('10.') || urlParams.has('local');

    if (isLocal) {
      const proto = window.location.protocol === 'https:' ? 'https:' : 'http:';
      return `${proto}//${host || 'localhost'}:2567`;
    }

    const saved = localStorage.getItem('gtf_colyseus_http_url');
    if (saved) return saved;

    return 'https://guess-the-frame-colyseus.onrender.com';
  },

  async wakeServerIfNeeded(onProgress) {
    const httpEndpoint = this.getHttpEndpoint();
    const maxRetries = 4;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);
        const res = await fetch(`${httpEndpoint}/health`, { signal: controller.signal, cache: 'no-store' });
        clearTimeout(timeoutId);
        if (res.ok) return true;
      } catch (e) {
        if (onProgress) onProgress(i + 1, maxRetries);
        await new Promise(r => setTimeout(r, 1500));
      }
    }
    return false;
  },

  prewarmServer() {
    try {
      fetch(`${this.getHttpEndpoint()}/health`, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
    } catch (e) {}
  },

  generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  },

  generateMaskedHint(title) {
    if (!title || typeof title !== 'string') return '';
    const clean = title.trim();
    if (!clean) return '';

    return clean.split(/\s+/).map(word => {
      const alphaIndices = [];
      for (let i = 0; i < word.length; i++) {
        if (/[a-zA-Z0-9]/i.test(word[i])) alphaIndices.push(i);
      }
      const L = alphaIndices.length;
      if (L === 0) return word;

      let revealCount = 1;
      if (L === 1) revealCount = 0;
      else if (L <= 5) revealCount = 1;
      else revealCount = Math.max(1, Math.min(Math.floor(L * 0.3), L - 3));

      const shuffled = [...alphaIndices].sort(() => Math.random() - 0.5);
      const revealSet = new Set(shuffled.slice(0, revealCount));

      const res = [];
      for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        if (!/[a-zA-Z0-9]/i.test(ch)) res.push(ch);
        else if (revealSet.has(i)) res.push(ch.toUpperCase());
        else res.push('_');
      }
      return res.join(' ');
    }).join('   ');
  },

  cleanupTransport() {
    if (typeof UI !== 'undefined' && UI.hideNetworkStatus) {
      UI.hideNetworkStatus();
    }
    if (this.colyseusRoom) {
      try { this.colyseusRoom.leave(); } catch(e) {}
      this.colyseusRoom = null;
    }
    this.isConnected = false;
  },

  sendEvent(eventType, payload = {}) {
    if (!this.colyseusRoom) return;
    if (eventType === 'UPDATE_HOST_SETTINGS' || eventType === 'SETTINGS_UPDATE') {
      this.colyseusRoom.send('update_settings', payload.settings || payload);
    } else if (eventType === 'HOST_SKIP_BROADCAST') {
      this.colyseusRoom.send('skip_round');
    } else if (eventType === 'PLAYER_LEAVE') {
      this.leaveRoom();
    } else {
      this.colyseusRoom.send(eventType, payload);
    }
  },

  broadcastState(reason = 'UPDATE') {
    if (!this.isHost || !this.colyseusRoom) return;
    if (this._mediaLoading || this._mediaFailed) { UI.showToast("Some frames could not load. Use Retry loading before starting."); return; }
    this.colyseusRoom.send('update_settings', {
      hostSettings: this.hostSettings,
      reason
    });
  },

  saveActiveSession() {
    try {
      if (!this.roomCode) return;
      const session = {
        roomCode: this.roomCode,
        playerId: this.playerId,
        playerName: this.playerName,
        playerAvatar: this.playerAvatar,
        isHost: !!this.isHost,
        isMatchActive: !!this.isMatchActive,
        hostSettings: this.hostSettings || null,
        timestamp: Date.now()
      };
      localStorage.setItem('gtf_active_session', JSON.stringify(session));
    } catch(e) {}
  },

  clearActiveSession() {
    try {
      localStorage.removeItem('gtf_active_session');
    } catch(e) {}
  },

  checkActiveSession() {
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room') || urlParams.get('join') || urlParams.get('code');

    let savedSession = null;
    try {
      const raw = localStorage.getItem('gtf_active_session');
      if (raw) savedSession = JSON.parse(raw);
    } catch(e) {}

    const isRecent = savedSession && savedSession.roomCode && (Date.now() - (savedSession.timestamp || 0) < 15 * 60 * 1000);

    if (roomParam) {
      const upperCode = roomParam.trim().toUpperCase();
      if (isRecent && savedSession.roomCode === upperCode) {
        this.promptRejoinModal(savedSession);
        return;
      }
      // Do NOT auto-join lobby! Stay on Home Screen so player can pick Avatar and Name.
      this.pendingRoomCode = upperCode;
      if (typeof UI !== 'undefined' && UI.prefillJoinCode) {
        UI.prefillJoinCode(upperCode);
      }
    } else if (isRecent) {
      this.promptRejoinModal(savedSession);
    } else if (savedSession) {
      this.clearActiveSession();
    }
  },

  promptRejoinModal(session) {
    this.pendingRejoinSession = session;
    if (typeof UI !== 'undefined' && UI.promptRejoinModal) {
      UI.promptRejoinModal(session);
    }
  },

  confirmRejoinRoom() {
    const session = this.pendingRejoinSession;
    if (!session || !session.roomCode) return;
    if (typeof UI !== 'undefined' && UI.closeRejoinModal) {
      UI.closeRejoinModal();
    }
    this.joinGame(session.roomCode);
  },

  dismissRejoinAndStartNew() {
    this.clearActiveSession();
    this.pendingRejoinSession = null;
    if (typeof UI !== 'undefined' && UI.closeRejoinModal) {
      UI.closeRejoinModal();
    }
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room') || urlParams.get('join') || urlParams.get('code');
    if (roomParam) {
      const upperCode = roomParam.trim().toUpperCase();
      this.pendingRoomCode = upperCode;
      if (typeof UI !== 'undefined' && UI.prefillJoinCode) {
        UI.prefillJoinCode(upperCode);
      }
    }
  },

  async createRoomFromWizard(wizardConfig) {
    const { mode, sections, rounds, totalRounds, playerName, avatar } = wizardConfig;
    this.playerName = playerName || 'Player';
    this.playerAvatar = (avatar && avatar.dataUri) || (typeof avatar === 'string' ? avatar : (avatar && avatar.url ? avatar.url : 'aman'));
    
    const modeCapitalized = mode === 'director' ? "Director's Cut" : (mode.charAt(0).toUpperCase() + mode.slice(1));
    const counts = {
      frames: (sections.includes('frame') ? (rounds.frame || 5) : 0),
      eyes: (sections.includes('eyes') ? (rounds.eyes || 5) : 0),
      dialogue: (sections.includes('dialogue') ? (rounds.dialogue || 5) : 0)
    };
    const totalR = totalRounds || (Object.values(counts).reduce((a, b) => a + b, 0)) || 15;

    localStorage.setItem('gtf_player_name', this.playerName);
    localStorage.setItem('gtf_player_avatar', this.playerAvatar);

    return this.hostGame({
      mode: modeCapitalized,
      category: sections.length >= 3 ? 'all' : (sections.length === 1 ? sections[0] : 'mixed'),
      categories: sections.map(s => s === 'frame' ? 'frames' : s),
      roundsByMode: counts,
      rounds: totalR,
      timer: 30,
      weeklyOnly: false
    });
  },

  async hostGame(options = {}) {
    this.init();
    this.cleanupTransport();
    this.isHost = true;
    this.roomCode = this.generateRoomCode();
    this.roomId = 'room_' + this.roomCode;
    this.hasJoinedAck = false;
    this.isJoining = false;

    const rawCounts = (options.roundsByMode && typeof options.roundsByMode === 'object')
      ? { ...options.roundsByMode }
      : { frames: 20, eyes: 10, dialogue: 10 };
    const counts = {
      frames: Math.min(40, Math.max(0, Number(rawCounts.frames !== undefined ? rawCounts.frames : 20))),
      dialogue: Math.min(40, Math.max(0, Number(rawCounts.dialogue !== undefined ? rawCounts.dialogue : 10))),
      eyes: Math.min(10, Math.max(0, Number(rawCounts.eyes !== undefined ? rawCounts.eyes : 10)))
    };
    const totalR = Math.min(80, Object.values(counts).reduce((a, b) => a + b, 0) || 40);

    this.hostSettings = {
      mode: options.mode || 'Popcorn',
      category: options.category || 'all',
      roundsByMode: counts,
      rounds: totalR,
      timer: options.timer || 30,
      weeklyOnly: options.weeklyOnly !== undefined ? options.weeklyOnly : false,
      isLocked: true
    };

    if (typeof UI !== 'undefined' && UI.hostSettings) {
      UI.hostSettings.mode = this.hostSettings.mode;
      UI.hostSettings.roundsByMode = { ...this.hostSettings.roundsByMode };
      UI.hostSettings.timer = this.hostSettings.timer;
      UI.hostSettings.rounds = totalR;
    }

    if (typeof UI !== 'undefined' && UI.showLoading) {
      UI.showLoading('Connecting to server...');
    }

    try {
      await this.wakeServerIfNeeded((attempt, max) => {
        if (typeof UI !== 'undefined' && UI.showLoading) {
          UI.showLoading(`Starting cloud server (${attempt}/${max})...`);
        }
      });

      const endpoint = this.getColyseusEndpoint();
      console.log('[Colyseus] Creating room on', endpoint);
      const client = new Colyseus.Client(endpoint);
      this.colyseusClient = client;

      const activeSections = options.sections || (options.categories ? options.categories : ['frames']);
      const room = await client.create('trivia_room', {
        roomCode: this.roomCode,
        name: this.playerName,
        avatar: this.playerAvatar,
        userId: this.playerId,
        mode: this.hostSettings.mode || options.mode || 'Popcorn',
        sections: activeSections,
        timer: this.hostSettings.timer || 30,
        rounds: totalR,
        category: this.hostSettings.category || 'all',
        roundsByMode: counts,
        weeklyOnly: this.hostSettings.weeklyOnly !== undefined ? this.hostSettings.weeklyOnly : false
      });

      this.colyseusRoom = room;
      this.playerId = room.sessionId;
      this.isHost = true;
      this.hasJoinedAck = true;
      this.isConnected = true;

      this.players = [{
        id: room.sessionId,
        name: this.playerName,
        avatar: this.playerAvatar,
        score: 0,
        isHost: true,
        loaded: false,
        isReady: false,
        assetProgress: 0,
        assetStatus: 'downloading'
      }];

      this.bindColyseusGame(room);
      this.saveActiveSession();

      if (typeof CreateRoomWizard !== 'undefined' && CreateRoomWizard.close) {
        CreateRoomWizard.close();
      }

      if (typeof UI !== 'undefined') {
        if (UI.hideLoading) UI.hideLoading();
        UI.setRoomCode(this.roomCode);
        UI.setHostControlsVisible(true);
        UI.renderLobbyPlayers();
        UI.renderScoreboard();
        UI.showScreen('lobbyScreen');
        const crownIcon = typeof SvgIcons !== 'undefined' ? SvgIcons.crown : '';
        UI.showToast(`${crownIcon} Room ${this.roomCode} created! Share the code with friends.`);
      }

      this.startAssetPreloading();
    } catch(err) {
      console.error('[Colyseus] Failed to create room:', err);
      if (typeof UI !== 'undefined') {
        if (UI.hideLoading) UI.hideLoading();
        UI.showToast('Could not connect to multiplayer server: ' + (err.message || 'Server offline. Please try again.'));
      }
      throw err;
    }
  },

  async joinGame(roomCode) {
    this.init();
    const cleanCode = String(roomCode || '').toUpperCase().trim().replace(/[^A-Z0-9]/g, '');
    if (!cleanCode || cleanCode.length < 3) {
      if (typeof UI !== 'undefined') UI.showToast('Please enter a valid room code!');
      return;
    }

    this.cleanupTransport();
    this.isHost = false;
    this.roomCode = cleanCode;
    this.roomId = 'room_' + this.roomCode;
    this.hasJoinedAck = false;
    this.isJoining = true;

    if (typeof UI !== 'undefined' && UI.showLoading) {
      UI.showLoading(`Connecting to Room ${cleanCode}...`);
    }

    try {
      const httpEndpoint = this.getHttpEndpoint();
      const wsEndpoint = this.getColyseusEndpoint();

      // 1. Wake server & resolve room metadata via fast HTTP API
      let resolvedRoomId = null;
      try {
        await this.wakeServerIfNeeded((attempt, max) => {
          if (typeof UI !== 'undefined' && UI.showLoading) {
            UI.showLoading(`Waking up server (${attempt}/${max})...`);
          }
        });

        const roomRes = await fetch(`${httpEndpoint}/api/room/${cleanCode}`);
        if (roomRes.ok) {
          const roomData = await roomRes.json();
          if (roomData && roomData.exists) {
            if (roomData.ongoing || (roomData.phase && roomData.phase !== 'lobby')) {
              throw new Error("Game has already started! Joining after match start is not allowed.");
            }
            if (roomData.roomId) {
              resolvedRoomId = roomData.roomId;
            }
          }
        } else if (roomRes.status === 404) {
          throw new Error(`Lobby "${cleanCode}" not found. Verify room code with host!`);
        }
      } catch (err) {
        if (err.message && (err.message.includes('not found') || err.message.includes('already started') || err.message.includes('not permitted') || err.message.includes('not allowed'))) {
          throw err;
        }
        console.warn('[Colyseus] Room API lookup fallback:', err);
      }

      if (typeof UI !== 'undefined' && UI.showLoading) {
        UI.showLoading(`Entering Room ${cleanCode}...`);
      }

      console.log('[Colyseus] Joining room', cleanCode, 'resolvedId:', resolvedRoomId, 'on', wsEndpoint);
      const client = new Colyseus.Client(wsEndpoint);
      this.colyseusClient = client;

      // 2. Direct joinById if resolved, otherwise fallback to join with roomCode option
      let room;
      if (resolvedRoomId) {
        room = await client.joinById(resolvedRoomId, {
          roomCode: this.roomCode,
          name: this.playerName,
          avatar: this.playerAvatar,
          userId: this.playerId
        });
      } else {
        room = await client.join('trivia_room', {
          roomCode: this.roomCode,
          name: this.playerName,
          avatar: this.playerAvatar,
          userId: this.playerId
        });
      }

      this.colyseusRoom = room;
      this.playerId = room.sessionId;
      this.isHost = false;
      this.hasJoinedAck = true;
      this.isJoining = false;
      this.isConnected = true;

      this.players = [{
        id: room.sessionId,
        name: this.playerName,
        avatar: this.playerAvatar,
        score: 0,
        isHost: false,
        loaded: false,
        isReady: false,
        assetProgress: 0,
        assetStatus: 'downloading'
      }];

      this.bindColyseusGame(room);
      this.saveActiveSession();

      if (typeof UI !== 'undefined') {
        if (UI.hideLoading) UI.hideLoading();
        UI.setRoomCode(this.roomCode);
        UI.setHostControlsVisible(false);
        UI.renderLobbyPlayers();
        UI.renderScoreboard();
        UI.showScreen('lobbyScreen');
        const rocketIcon = typeof SvgIcons !== 'undefined' ? SvgIcons.rocket : '';
        UI.showToast(`${rocketIcon} Connected to room ${this.roomCode}!`);
      }

      this.startAssetPreloading();
    } catch(err) {
      console.error('[Colyseus] Failed to join room:', err);
      this.isJoining = false;
      if (typeof UI !== 'undefined') {
        if (UI.hideLoading) UI.hideLoading();
        const notFound = err.message && (err.message.includes('no rooms') || err.message.includes('not found') || err.message.includes('closed'));
        const warnIcon = typeof SvgIcons !== 'undefined' ? SvgIcons.alert : '';
        UI.showToast(notFound ? `${warnIcon} Lobby "${cleanCode}" not found. Verify room code!` : `${warnIcon} Could not join: ${err.message || 'Server unreachable'}`);
      }
    }
  },

  startAssetPreloading() {
    const getMe = () => (this.players || []).find(p => p.id === this.playerId);
    let me = getMe();
    if (me) {
      me.assetProgress = 0;
      me.assetStatus = 'downloading';
      me.isReady = false;
      me.loaded = false;
    }
    if (typeof UI !== 'undefined') {
      if (UI.renderLobbyPlayers) UI.renderLobbyPlayers();
      if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
    }

    const reportProgress = (pct, status) => {
      const currentMe = getMe();
      if (currentMe && currentMe.isReady && currentMe.assetProgress >= 100) {
        return;
      }
      const validPct = Math.max(0, Math.min(100, Math.round(pct)));
      const isComplete = validPct >= 100;
      if (currentMe) {
        if (validPct < (currentMe.assetProgress || 0)) return;
        currentMe.assetProgress = validPct;
        currentMe.assetStatus = status || (isComplete ? 'ready' : (validPct >= 90 ? 'verifying' : 'downloading'));
        currentMe.isReady = isComplete;
        currentMe.loaded = isComplete;
      }
      if (this.colyseusRoom) {
        try {
          this.colyseusRoom.send('asset_progress', { progress: validPct, status: currentMe ? currentMe.assetStatus : status });
          if (isComplete) {
            this.colyseusRoom.send('player_ready', { isReady: true });
          }
        } catch (e) {
          console.warn('[Colyseus] Failed to send asset progress:', e);
        }
      }
      if (typeof UI !== 'undefined') {
        if (UI.renderLobbyPlayers) UI.renderLobbyPlayers();
        if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
      }
    };

    // Gather core UI assets to preload (avatars & backgrounds)
    const items = [
      { content: '/bg/guess_the_frame.webp', type: 'image' },
      { content: '/bg/cinema_bg.webp', type: 'image' },
      { content: '/avvtar/aman.svg', type: 'image' },
      { content: '/avvtar/amish.svg', type: 'image' },
      { content: '/avvtar/aziz.svg', type: 'image' },
      { content: '/avvtar/vish.svg', type: 'image' }
    ];

    // Failsafe timer: guarantee full readiness within 1.2s max so host is never stuck
    const failsafe = setTimeout(() => {
      reportProgress(100, 'ready');
    }, 1200);

    if (typeof AssetPreloader !== 'undefined' && AssetPreloader.preloadRoomAssets) {
      AssetPreloader.preloadRoomAssets(items, (pct, status) => {
        if (pct >= 100) clearTimeout(failsafe);
        reportProgress(pct, status);
      });
    } else {
      let step = 20;
      const interval = setInterval(() => {
        step += 25;
        if (step >= 100) {
          clearInterval(interval);
          clearTimeout(failsafe);
          reportProgress(100, 'ready');
        } else {
          reportProgress(step, step >= 85 ? 'verifying' : 'downloading');
        }
      }, 160);
    }
  },

  startGame(options = {}) {
    if (!this.isHost || !this.colyseusRoom) return;

    const otherUnready = (this.players || []).filter(p => p.id !== this.playerId && !p.isReady && !p.loaded);
    if (otherUnready.length > 0) {
      if (typeof UI !== 'undefined') {
        if (UI.showToast) UI.showToast("Waiting for other players to finish loading assets");
        if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
      }
      return;
    }

    const rawCounts = options.roundsByMode || this.hostSettings.roundsByMode || { frames: 5, eyes: 5, dialogue: 5 };
    const counts = {
      frames: Math.min(40, Math.max(0, Number(rawCounts.frames !== undefined ? rawCounts.frames : 5))),
      dialogue: Math.min(40, Math.max(0, Number(rawCounts.dialogue !== undefined ? rawCounts.dialogue : 5))),
      eyes: Math.min(10, Math.max(0, Number(rawCounts.eyes !== undefined ? rawCounts.eyes : 5)))
    };
    const cat = options.category || this.hostSettings.category || 'all';
    const totalRounds = options.rounds || Object.values(counts).reduce((a, b) => a + b, 0) || 15;
    const timer = Number(options.timer) || this.hostSettings.timer || 30;
    const weeklyOnly = options.weeklyOnly !== undefined ? Boolean(options.weeklyOnly) : (this.hostSettings && this.hostSettings.weeklyOnly !== undefined ? Boolean(this.hostSettings.weeklyOnly) : false);

    this.hostSettings = { ...this.hostSettings, category: cat, rounds: totalRounds, timer, roundsByMode: counts, weeklyOnly };

    this.colyseusRoom.send('start_game', {
      category: cat,
      rounds: totalRounds,
      timer,
      roundsByMode: counts,
      weeklyOnly
    });
  },

  setupRoundUI(frame, timerDuration, roundIndex, totalRounds) {
    totalRounds = totalRounds || 20;

    let revealContent = frame.revealContent || '';
    if (!revealContent && frame.type === 'eye' && frame.content) {
      const eyeSec = typeof GAME_SECTIONS !== 'undefined' && GAME_SECTIONS.find(s => s.id === 3 || s.name === 'Guess the Eye');
      if (eyeSec) {
        const match = eyeSec.frames.find(f => f.content === frame.content || (frame.answer && f.answer === frame.answer));
        if (match && match.revealContent) {
          revealContent = match.revealContent;
        }
      }
    }

    const content = frame.type === 'dialogue' ? frame.dialogue : frame.content;

    // Immediately preload and warm current frame image and reveal image in GPU VRAM
    if (typeof MediaCache !== 'undefined') {
      if (content && frame.type !== 'dialogue') MediaCache.preload(content);
      if (revealContent) MediaCache.preload(revealContent);
    }

    UI.setupRoundMedia({
      type: frame.type,
      content: content,
      revealContent: revealContent,
      year: frame.year || '',
      round: roundIndex + 1,
      totalRounds
    });

    if (typeof Haptics !== 'undefined') Haptics.roundStart();
    UI.showScreen('gameScreen');
  },

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  stopRevealTimer() {
    if (this.revealTimerInterval) {
      clearInterval(this.revealTimerInterval);
      this.revealTimerInterval = null;
    }
  },

  submitGuess(text) {
    if (this.colyseusRoom && (this.colyseusRoom.state.isPaused || !['playing', 'tie_breaker'].includes(this.colyseusRoom.state.phase))) return;
    const clean = String(text || '').trim();
    if (!clean) return;

    if (this.hasGuessedThisRound || this.isRoundFinished) {
      this.sendChat(clean);
      return;
    }

    if (clean.startsWith('/chat ') || clean.startsWith('/c ')) {
      const chatMsg = clean.replace(/^\/(chat|c)\s+/, '');
      if (chatMsg) {
        this.sendChat(chatMsg);
        return;
      }
    }

    if (this.colyseusRoom) {
      this.colyseusRoom.send("submit_guess", { text: clean });
    }
  },

  requestHint() {
    if (this.colyseusRoom && (this.colyseusRoom.state.isPaused || !['playing', 'tie_breaker'].includes(this.colyseusRoom.state.phase))) return;
    if (this.hasUsedHintThisRound || this.hasGuessedThisRound) return;
    this.hasUsedHintThisRound = true;

    if (this.colyseusRoom) {
      this.colyseusRoom.send("request_hint");
      if (typeof Haptics !== 'undefined') Haptics.hint();
      if (typeof SoundEffects !== 'undefined') SoundEffects.playHint();
    }
  },

  skipRound() {
    if (!this.isHost) return;
    if (this.colyseusRoom) {
      this.colyseusRoom.send("skip_round");
    }
  },

  nextRound() {
    this.stopRevealTimer();
    if (!this.isHost || this._nextPending) return;
    this._nextPending = true;
    const btn = document.getElementById('btnNextRound');
    if (btn) { btn.disabled = true; btn.textContent = 'STARTING NEXT ROUND...'; }
    setTimeout(() => {
      if (this._nextPending && this.colyseusRoom?.state?.phase === 'round_reveal') {
        this._nextPending = false;
        if (btn) { btn.disabled = false; btn.textContent = 'RETRY NEXT ROUND'; }
        UI.showToast('Round change not confirmed. Check your connection and retry.');
      }
    }, 5000);
    if (this.colyseusRoom) {
      this.colyseusRoom.send("next_round");
    } else {
      if (this.currentPlaylist && this.currentPlayIndex + 1 < this.currentPlaylist.length) {
        this.setupRoundUI(this.currentPlaylist[this.currentPlayIndex + 1], 30, this.currentPlayIndex + 1, this.currentPlaylist.length);
      } else {
        this.finishGame();
      }
    }
  },

  endMatch() {
    if (!this.isHost) return;
    if (this.colyseusRoom) {
      try {
        this.colyseusRoom.send("host_end_game");
      } catch (err) {
        console.warn("[GameClient] host_end_game error:", err);
      }
    }
    this.finishGame();
  },

  finishGame() {
    this.stopTimer();
    this.stopRevealTimer();
    if (typeof UI !== 'undefined' && UI.dismissRoundIntro) UI.dismissRoundIntro();
    this.isMatchActive = false;
    this.isRoundFinished = true;
    this.clearActiveSession();

    if (typeof SoundEffects !== 'undefined') SoundEffects.playReveal();
    if (typeof UI !== 'undefined') {
      UI.showScreen('gameOverScreen');
      UI.renderPodium();
    }
  },

  sendChat(text) {
    const clean = String(text || '').trim();
    if (!clean) return;

    if (this.colyseusRoom) {
      this.colyseusRoom.send("send_chat", { text: clean });
    }
  },

  async preloadMatchMedia(room, data) {
    if (!Array.isArray(data?.mediaUrls)) return;
    const generation = this._preloadGeneration = (this._preloadGeneration || 0) + 1;
    this._lastMediaUrls = data.mediaUrls;
    this._mediaLoading = true;
    const result = await MediaCache.preloadBatch(data.mediaUrls, 8);
    if (generation !== this._preloadGeneration || room !== this.colyseusRoom) return;
    this._mediaLoading = false;
    this._mediaFailed = !!result.failed.length;
    room.send('asset_progress', { progress: this._mediaFailed ? 0 : 100, status: this._mediaFailed ? 'error' : 'ready' });
    if (this._mediaFailed) {
      UI.showNetworkStatus(result.failed.length + ' frame(s) failed to load.');
      const badge = document.getElementById('networkStatusBadge');
      if (badge && !badge.querySelector('button')) {
        const retry = document.createElement('button');
        retry.textContent = 'Retry loading';
        retry.onclick = () => { retry.remove(); this.preloadMatchMedia(room, data); };
        badge.appendChild(retry);
      }
    } else if (!this.isPaused) UI.hideNetworkStatus();
  },

  bindColyseusGame(room) {
    this.colyseusRoom = room;

    room.onMessage("player_asset_update", (data) => {
      if (!data) return;
      const target = (this.players || []).find(p => p.id === data.playerId);
      if (target) {
        target.assetProgress = data.progress !== undefined ? data.progress : target.assetProgress;
        target.assetStatus = data.status || target.assetStatus;
        target.isReady = !!data.isReady;
        target.loaded = !!data.isReady;
        if (typeof UI !== 'undefined') {
          if (UI.renderLobbyPlayers) UI.renderLobbyPlayers();
          if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
        }
      }
    });

    room.onMessage("player_ready", (data) => {
      if (!data) return;
      const target = (this.players || []).find(p => p.id === (data.playerId || this.playerId));
      if (target) {
        target.isReady = true;
        target.loaded = true;
        target.assetProgress = 100;
        target.assetStatus = 'ready';
        if (typeof UI !== 'undefined') {
          if (UI.renderLobbyPlayers) UI.renderLobbyPlayers();
          if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
        }
      }
    });

    room.onMessage("start_error", (data) => {
      if (data) {
        const msg = data.message || "Waiting for players to finish loading assets";
        if (typeof UI !== 'undefined' && UI.showToast) {
          UI.showToast(msg);
          if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
        } else {
          alert(msg);
        }
      }
    });

    room.onMessage("guess_result", (res) => {
      if (res && res.isCorrect) {
        this.hasGuessedThisRound = true;
        if (typeof Haptics !== 'undefined') Haptics.correct();
        if (typeof SoundEffects !== 'undefined') SoundEffects.playCorrect();
        const me = this.players.find(p => p.id === this.playerId);
        if (me) me.score = (me.score || 0) + (res.points || 0);
        if (typeof UI !== 'undefined') {
          const streakBonus = res.streak && res.streak > 1 ? ` 🔥 ${res.streak}x STREAK!` : '';
          if (UI.showGuessSuccess) UI.showGuessSuccess(res.position, res.points, streakBonus);
          else if (UI.showToast) UI.showToast(`🎉 Correct! +${res.points} pts!${streakBonus}`);
          if (UI.renderScoreboard) UI.renderScoreboard();
        }
      } else {
        if (typeof Haptics !== 'undefined') Haptics.wrong();
        if (typeof SoundEffects !== 'undefined') SoundEffects.playWrong();
        if (typeof UI !== 'undefined' && UI.shakeGuessInput) UI.shakeGuessInput();
      }
    });

    room.onMessage("hint_response", (res) => {
      if (res && res.maskedHint) {
        this.currentMaskedHint = res.maskedHint;
        if (typeof UI !== 'undefined' && UI.displayHintBanner) {
          UI.displayHintBanner(res.maskedHint, res.pointsDeducted || 2);
        }
      }
    });

    room.onMessage("chat_warning", (res) => {
      if (res && res.message && typeof UI !== 'undefined' && UI.showToast) {
        UI.showToast(res.message);
      }
    });

    room.onMessage("settings_updated", (data) => {
      if (data && data.hostSettings) {
        this.hostSettings = Object.assign(this.hostSettings || {}, data.hostSettings);
        if (typeof UI !== 'undefined') {
          if (UI.hostSettings && data.hostSettings.roundsByMode) {
            UI.hostSettings.roundsByMode = { ...data.hostSettings.roundsByMode };
          }
          if (UI.hostSettings && data.hostSettings.timer) {
            UI.hostSettings.timer = data.hostSettings.timer;
          }
          if (UI.renderLobbyControls) UI.renderLobbyControls();
          const weeklyToggle = document.getElementById('toggleWeeklyDropsMobile');
          if (weeklyToggle && data.hostSettings.weeklyOnly !== undefined) {
            weeklyToggle.checked = Boolean(data.hostSettings.weeklyOnly);
          }
        }
      }
    });

    room.onMessage("kicked", (data) => {
      alert(data?.message || 'You were removed from the room by the host.');
      this.leaveRoom();
    });

    room.onMessage("return_to_lobby", () => {
      this.isMatchActive = false;
      this.isRoundFinished = false;
      if (typeof UI !== 'undefined') {
        UI.showScreen('lobbyScreen');
        UI.renderLobbyPlayers();
      }
    });

    room.onMessage("preload_match_media", data => this.preloadMatchMedia(room, data));
    room.send('request_preload');

    room.onMessage("host_migrated", (data) => {
      console.log('[Colyseus] Host migrated to:', data);
      const wasHost = this.isHost;
      this.isHost = Boolean(data && data.hostId === this.playerId);
      if (typeof UI !== 'undefined') {
        if (UI.setHostControlsVisible) {
          UI.setHostControlsVisible(this.isHost);
        }
        if (UI.renderLobbyPlayers) {
          UI.renderLobbyPlayers();
        }
        if (UI.renderLobbyControls) {
          UI.renderLobbyControls();
        }
        if (this.isHost && !wasHost && UI.showNotification) {
          UI.showNotification('👑 You are now the Host!', 'success');
        }
      }
      this.saveActiveSession();
    });

    if (room.state && room.state.currentRoundWinners) {
      room.state.currentRoundWinners.onAdd((winner) => {
        if (winner && typeof UI !== 'undefined' && UI.appendChatMessage) {
          UI.appendChatMessage({
            isWinner: true,
            senderId: winner.playerId,
            senderName: winner.playerName,
            senderAvatar: winner.avatar,
            position: winner.position,
            points: winner.points,
            streak: winner.streak
          });
          const dot = document.getElementById('chatUnreadDot');
          const drawer = document.getElementById('chatDrawer');
          if (dot && (!drawer || !drawer.classList.contains('open'))) {
            dot.style.display = 'block';
          }
        }
      });
    }

    if (room.state && room.state.chatMessages) {
      room.state.chatMessages.onAdd((chat) => {
        if (chat && typeof UI !== 'undefined' && UI.appendChatMessage) {
          // Suppress raw server system message if it's a guess/winner notification (handled by currentRoundWinners)
          if (chat.isSystem && typeof chat.text === 'string' && (
            chat.text.includes('guessed correctly') || 
            chat.text.includes('guessed the answer') ||
            (chat.text.includes('pts') && (chat.text.includes('🥇') || chat.text.includes('🥈') || chat.text.includes('🥉')))
          )) {
            return;
          }
          UI.appendChatMessage({
            id: chat.id,
            senderId: chat.senderId,
            senderName: chat.senderName,
            senderAvatar: chat.senderAvatar || chat.avatar || 'aman',
            text: chat.text,
            timestamp: chat.timestamp,
            isSystem: chat.isSystem
          });
          const dot = document.getElementById('chatUnreadDot');
          const drawer = document.getElementById('chatDrawer');
          if (dot && (!drawer || !drawer.classList.contains('open'))) {
            dot.style.display = 'block';
          }
        }
      });
    }

    room.onStateChange((state) => {
      if (!state) return;

      // 1. Sync players and scores
      if (state.players) {
        const currentIds = new Set();
        state.players.forEach((p, sessionId) => {
          currentIds.add(sessionId);
          let localP = this.players.find(lp => lp.id === sessionId);
          if (!localP) {
            localP = {
              id: sessionId,
              name: p.name,
              avatar: p.avatar,
              score: p.score,
              isHost: p.isHost,
              loaded: p.isReady || false,
              isReady: p.isReady || false,
              assetProgress: p.assetProgress || 0,
              assetStatus: p.assetStatus || 'downloading'
            };
            this.players.push(localP);
          } else {
            localP.name = p.name;
            localP.avatar = p.avatar;
            localP.score = p.score;
            localP.isHost = p.isHost;
            if (p.isReady !== undefined) {
              localP.isReady = p.isReady;
              localP.loaded = p.isReady;
            }
            if (p.assetProgress !== undefined) {
              localP.assetProgress = p.assetProgress;
            }
            if (p.assetStatus) {
              localP.assetStatus = p.assetStatus;
            }
          }
          if (sessionId === this.playerId) {
            const hostChanged = (this.isHost !== p.isHost);
            this.isHost = p.isHost;
            if (typeof UI !== 'undefined') {
              if (UI.setHostControlsVisible) UI.setHostControlsVisible(this.isHost);
              if (hostChanged && this.isHost && UI.showNotification) {
                UI.showNotification('👑 You are now the Host!', 'success');
              }
            }
          }
        });
        this.players = this.players.filter(lp => currentIds.has(lp.id));
        if (typeof UI !== 'undefined') {
          if (UI.renderLobbyPlayers) UI.renderLobbyPlayers();
          if (UI.renderScoreboard) UI.renderScoreboard();
          if (UI.updateLobbyStartBtn) UI.updateLobbyStartBtn();
        }
      }

      const paused = !!state.isPaused;
      if (this.isPaused !== paused) {
        this.isPaused = paused;
        if (paused) UI.showNetworkStatus('Game paused by host');
        else UI.hideNetworkStatus();
      }
      if (state.phase === 'playing' || state.phase === 'tie_breaker') {
        const me = state.players.get(this.playerId);
        const input = document.getElementById('mobileGuessInput');
        const hint = document.getElementById('mobileHintBtn');
        if (input) input.disabled = paused || !!me?.hasGuessedCorrectly;
        if (hint) hint.disabled = paused || !!me?.hasGuessedCorrectly || !!me?.hasUsedHint;
      }
      if (state.phase === 'round_reveal') {
        const btn = document.getElementById('btnNextRound');
        const wait = document.getElementById('revealWaitingNotice');
        const label = state.currentRound >= state.totalRounds ? 'FINISH MATCH' : 'NEXT ROUND';
        if (btn && !this._nextPending) btn.textContent = label + ' (' + state.timeRemaining + 's)';
        if (wait) wait.textContent = 'WAITING FOR HOST... (' + state.timeRemaining + 's)';
      } else this._nextPending = false;

      // 2. Phase transitions
      if (state.phase === "lobby") {
        if (this.isMatchActive) {
          this.isMatchActive = false;
          this.isRoundFinished = false;
          if (typeof UI !== 'undefined') {
            UI.showScreen('lobbyScreen');
            UI.renderLobbyPlayers();
          }
        }
      } else if (state.phase === "countdown") {
        if (typeof UI !== 'undefined' && UI.showCountdownOverlay) {
          UI.showCountdownOverlay();
        }
        if (typeof SoundEffects !== 'undefined') SoundEffects.playTick();
      } else if (state.phase === "round_intro") {
        if (typeof UI !== 'undefined' && UI.showScreen) {
          UI.showScreen('gameScreen');
        }
        // Pre-warm the upcoming frame immediately in background while intro card is showing
        if (state.currentMediaContent && state.currentMediaType !== 'dialogue') {
          if (typeof MediaCache !== 'undefined' && MediaCache.preload) {
            MediaCache.preload(state.currentMediaContent);
          }
        }
        if (typeof UI !== 'undefined' && UI.showRoundIntro) {
          UI.showRoundIntro(state.currentRound || 1, state.totalRounds || 20, state.currentMediaType || 'image');
        }
      } else if (state.phase === "playing" || state.phase === "tie_breaker") {
        if (typeof UI !== 'undefined' && UI.hideRoundIntro) {
          UI.hideRoundIntro();
        }
        const roundNum = state.currentRound || 1;
        const roundIndex = roundNum - 1;
        const needsNewRound = (
          roundIndex !== this.currentPlayIndex ||
          !this.isMatchActive ||
          this.isRoundFinished ||
          !this.currentClientFrame ||
          this.currentClientFrame.content !== (state.currentMediaContent || '') ||
          this.currentClientFrame.roundNum !== roundNum
        );
        if (needsNewRound && state.currentMediaContent) {
          this.isMatchActive = true;
          this.isRoundFinished = false;
          this.currentPlayIndex = roundIndex;
          this.hasGuessedThisRound = false;
          this.hasUsedHintThisRound = false;
          this.currentRoundWinners = [];

          let revealContent = '';
          if (state.currentMediaType === 'eye' && state.currentMediaContent) {
            const eyeSec = typeof GAME_SECTIONS !== 'undefined' && GAME_SECTIONS.find(s => s.id === 3 || s.name === 'Guess the Eye');
            if (eyeSec) {
              const match = eyeSec.frames.find(f => f.content === state.currentMediaContent || (state.revealedAnswer && f.answer === state.revealedAnswer));
              if (match && match.revealContent) {
                revealContent = match.revealContent;
              }
            }
          }

          const clientFrame = {
            type: state.currentMediaType || 'image',
            content: state.currentMediaContent || '',
            year: state.currentYear || '',
            dialogue: state.currentMediaType === 'dialogue' ? state.currentMediaContent : '',
            revealContent: revealContent,
            sectionName: state.currentMediaType === 'dialogue' ? 'Guess the Dialogue' : (state.currentMediaType === 'eye' ? 'Guess the Eye' : 'Guess the Frame'),
            roundNum: roundNum
          };
          this.currentClientFrame = clientFrame;

          this.setupRoundUI(clientFrame, state.timeRemaining || 30, roundIndex, state.totalRounds || 20);
        }

        if (typeof UI !== 'undefined' && UI.updateTimer) {
          UI.updateTimer(state.timeRemaining);
        }
      } else if (state.phase === "round_reveal") {
        if (!this.isRoundFinished) {
          this.isRoundFinished = true;
          const winners = [];
          if (state.currentRoundWinners) {
            state.currentRoundWinners.forEach(w => winners.push({
              playerId: w.playerId,
              playerName: w.playerName,
              position: w.position,
              points: w.points
            }));
          }
          this.currentRoundWinners = winners;
          if (typeof SoundEffects !== 'undefined') SoundEffects.playReveal();
          if (typeof Haptics !== 'undefined') Haptics.correct();
          if (typeof UI !== 'undefined') {
            UI.showScreen('revealScreen');
            UI.renderRoundReveal({
              answer: state.revealedAnswer,
              year: state.currentYear,
              type: state.currentMediaType || 'image',
              content: state.currentMediaType === 'dialogue' ? state.currentMediaContent : state.currentMediaContent,
              revealedContent: state.revealedContent || state.currentMediaContent,
              winners: this.currentRoundWinners
            });
          }
          this.saveActiveSession();
        }
      } else if (state.phase === "game_over") {
        if (this.isMatchActive) {
          this.finishGame();
        }
      }
    });

    room.onMessage("pong", (data) => {
      // Heartbeat acknowledged by server
    });

    if (room.reconnectionToken) {
      sessionStorage.setItem('gtf_m_reconnection_token', room.reconnectionToken);
    }

    if (this._heartbeatInterval) clearInterval(this._heartbeatInterval);
    this._heartbeatInterval = setInterval(() => {
      if (this.colyseusRoom && this.colyseusRoom.connection && this.colyseusRoom.connection.isOpen) {
        this.colyseusRoom.send("ping");
      }
    }, 15000);

    room.onError((code, message) => {
      console.warn(`[Colyseus] Room error (${code}): ${message}`);
    });

    room.onLeave(async (code) => {
      console.log(`[Colyseus] Disconnected from room with code ${code}`);
      if (this._heartbeatInterval) {
        clearInterval(this._heartbeatInterval);
        this._heartbeatInterval = null;
      }

      // If unexpected disconnect (e.g. mobile 4G handover or screen lock), attempt reconnect with retries
      const token = sessionStorage.getItem('gtf_m_reconnection_token');
      if (code !== 1000 && token && !this._isReconnecting) {
        this._isReconnecting = true;
        UI.showNetworkStatus("Connection interrupted. Reconnecting...");
        if (typeof UI !== 'undefined' && UI.showToast) {
          UI.showToast('⚠️ Connection interrupted. Reconnecting...');
        }

        let reconnectedRoom = null;
        const endpoint = this.getColyseusEndpoint();
        for (let attempt = 1; attempt <= 4; attempt++) {
          try {
            console.log(`[Colyseus] Reconnection attempt ${attempt}/4...`);
            const client = new Colyseus.Client(endpoint);
            reconnectedRoom = await client.reconnect(token);
            if (reconnectedRoom) break;
          } catch (e) {
            console.warn(`[Colyseus] Reconnection attempt ${attempt} failed:`, e?.message || e);
            if (attempt < 4) {
              await new Promise(r => setTimeout(r, 2000));
            }
          }
        }

        if (reconnectedRoom) {
          this._isReconnecting = false;
          this.colyseusRoom = reconnectedRoom;
          this.playerId = reconnectedRoom.sessionId;
          this.bindColyseusGame(reconnectedRoom);
          UI.hideNetworkStatus();
          if (typeof UI !== 'undefined' && UI.showToast) {
            UI.showToast('✅ Restored connection to game!');
          }
          return;
        }

        this._isReconnecting = false;
        console.warn('[Colyseus] All automatic reconnection attempts exhausted');
      }

      this.colyseusRoom = null;
      if (code !== 1000) UI.showNetworkStatus("Disconnected. Rejoin the room to continue.");
    });
  },

  leaveRoom() {
    sessionStorage.removeItem('gtf_m_reconnection_token');
    if (this._heartbeatInterval) {
      clearInterval(this._heartbeatInterval);
      this._heartbeatInterval = null;
    }
    this.clearActiveSession();
    if (typeof UI !== 'undefined' && UI.dismissRoundIntro) UI.dismissRoundIntro();
    this.stopTimer();
    this.stopRevealTimer();
    this.cleanupTransport();

    this.roomCode = '';
    this.roomId = '';
    this.isHost = false;
    this.isMatchActive = false;
    this.isRoundFinished = false;
    this.players = [];

    if (typeof UI !== 'undefined') {
      UI.showScreen('homeScreen');
    }
  }
};

window.GameClient = GameClient;
window.NetworkSecurity = NetworkSecurity;
window.FuzzyMatcher = FuzzyMatcher;
