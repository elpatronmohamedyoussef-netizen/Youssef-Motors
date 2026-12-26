/**
 * Youssef Motors — Assistant IA connecté à l'API Groq
 * ─────────────────────────────────────────────────────────────────────────────
 * Version 4.0 — Intégration Groq (llama-3.3-70b-versatile)
 *
 * Architecture :
 *   - Ce fichier (front-end) gère UNIQUEMENT l'UI du widget de chat.
 *   - Les appels à l'API Groq passent par le proxy sécurisé → POST /api/chat
 *   - La clé GROQ_API_KEY reste côté serveur (server.js + .env), jamais exposée.
 *
 * Fonctionnalités :
 *   ✅ Historique de conversation multi-tours (6 derniers messages conservés)
 *   ✅ Indicateur "en train d'écrire..." (typing indicator)
 *   ✅ Chips de démarrage rapide
 *   ✅ Gestion des erreurs réseau/API avec messages utilisateur clairs
 *   ✅ Scroll automatique vers le bas
 *   ✅ Désactivation de l'input pendant la réponse IA
 *   ✅ Markdown basique dans les réponses (gras, listes)
 * ─────────────────────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     CONFIGURATION
  ───────────────────────────────────────────────────────────── */
  const CONFIG = {
    // URL du proxy backend — en développement local c'est /api/chat
    // En production, remplace par l'URL complète de ton backend.
    apiEndpoint  : '/api/chat',

    // Nombre de messages utilisateur/assistant à conserver dans l'historique
    // envoyé à l'API (hors message système). 6 tours = 12 messages max.
    historyLength: 12,

    // Délai simulé pour l'indicateur "typing" (ms) — purement visuel
    typingDelay  : 300,

    // Infos concession (affichage widget)
    concession: {
      name    : 'Youssef Motors',
      tagline : 'Votre conseiller auto & moto',
      tel     : '+33 (0)1 42 68 00 00',
      horaires: 'Lun – Sam · 9h – 20h',
      ctaUrl  : 'catalog.html'
    }
  };

  /* ─────────────────────────────────────────────────────────────
     CHIPS DE DÉMARRAGE RAPIDE
  ───────────────────────────────────────────────────────────── */
  const QUICK_CHIPS = [
    { label: '🚗 Trouver une voiture',   text: 'Je cherche une voiture, tu peux m\'aider ?' },
    { label: '🏍️ Chercher une moto',     text: 'Je voudrais trouver une moto adaptée à mon permis.' },
    { label: '💶 Simuler un financement', text: 'Comment fonctionne le financement LOA ?' },
    { label: '🔄 Estimer ma reprise',     text: 'Je voudrais connaître la valeur de mon véhicule en reprise.' },
    { label: '📅 Prendre un essai',       text: 'Je souhaite réserver un essai.' },
    { label: '🛡️ Véhicule occasion',      text: 'Quelles garanties avez-vous sur les véhicules d\'occasion ?' },
  ];

  /* ─────────────────────────────────────────────────────────────
     ÉTAT
  ───────────────────────────────────────────────────────────── */
  let conversationHistory = [];   // [{role: 'user'|'assistant', content: '...'}]
  let isOpen              = false;
  let isWaiting           = false; // true pendant qu'on attend la réponse Groq

  /* ─────────────────────────────────────────────────────────────
     INJECTION DU WIDGET HTML
  ───────────────────────────────────────────────────────────── */
  function injectWidget() {
    const widget = document.createElement('div');
    widget.id = 'ym-assistant';
    widget.innerHTML = `
      <!-- Bouton lanceur flottant -->
      <button id="ym-launcher" aria-label="Ouvrir l'assistant Youssef Motors" title="Assistant IA">
        <span id="ym-launcher-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14
                 a2 2 0 012 2v8a2 2 0 01-2 2h-5l-3 3-3-3z"/>
          </svg>
        </span>
        <span id="ym-notif-dot"></span>
      </button>

      <!-- Fenêtre de chat -->
      <div id="ym-chat-window" role="dialog" aria-label="Chat Youssef Motors" aria-hidden="true">

        <!-- En-tête -->
        <div id="ym-header">
          <div id="ym-header-info">
            <div id="ym-avatar">🚗</div>
            <div>
              <div id="ym-header-name">${CONFIG.concession.name}</div>
              <div id="ym-header-status">
                <span id="ym-status-dot"></span> Assistant IA actif
              </div>
            </div>
          </div>
          <button id="ym-close-btn" aria-label="Fermer le chat">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Corps — messages -->
        <div id="ym-messages" role="log" aria-live="polite"></div>

        <!-- Chips de démarrage -->
        <div id="ym-chips-container">
          ${QUICK_CHIPS.map(c =>
            `<button class="ym-chip" data-text="${c.text}">${c.label}</button>`
          ).join('')}
        </div>

        <!-- Zone de saisie -->
        <div id="ym-input-area">
          <textarea
            id="ym-input"
            placeholder="Posez votre question…"
            rows="1"
            maxlength="500"
            aria-label="Votre message"
          ></textarea>
          <button id="ym-send-btn" aria-label="Envoyer">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
            </svg>
          </button>
        </div>

        <!-- Pied de page -->
        <div id="ym-footer">
          Propulsé par <strong>Groq AI</strong> · <a href="tel:${CONFIG.concession.tel}">${CONFIG.concession.tel}</a>
        </div>
      </div>
    `;
    document.body.appendChild(widget);
    injectStyles();
    bindEvents();

    // Message de bienvenue après un court délai
    setTimeout(showWelcome, 600);
  }

  /* ─────────────────────────────────────────────────────────────
     MESSAGE DE BIENVENUE
  ───────────────────────────────────────────────────────────── */
  function showWelcome() {
    appendBotMessage(
      `👋 Bonjour et bienvenue chez **${CONFIG.concession.name}** !\n\n` +
      `Je suis votre conseiller IA, disponible pour vous aider à :\n` +
      `• Trouver le véhicule idéal dans notre catalogue de **1 850 véhicules**\n` +
      `• Simuler un financement LOA, crédit ou LLD\n` +
      `• Estimer votre reprise et planifier un essai\n\n` +
      `Par quoi puis-je commencer ? 🚗`
    );
  }

  /* ─────────────────────────────────────────────────────────────
     ÉVÉNEMENTS
  ───────────────────────────────────────────────────────────── */
  function bindEvents() {
    const launcher    = document.getElementById('ym-launcher');
    const closeBtn    = document.getElementById('ym-close-btn');
    const sendBtn     = document.getElementById('ym-send-btn');
    const input       = document.getElementById('ym-input');
    const chipsContainer = document.getElementById('ym-chips-container');

    launcher.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', closeChat);

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });

    // Auto-resize du textarea
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    });

    // Chips
    chipsContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('.ym-chip');
      if (chip) {
        const text = chip.dataset.text;
        input.value = text;
        handleSend();
        // Masque les chips après utilisation
        chipsContainer.style.display = 'none';
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────
     TOGGLE / OPEN / CLOSE
  ───────────────────────────────────────────────────────────── */
  function toggleChat() {
    isOpen ? closeChat() : openChat();
  }

  function openChat() {
    isOpen = true;
    const win = document.getElementById('ym-chat-window');
    const dot = document.getElementById('ym-notif-dot');
    win.classList.add('ym-open');
    win.setAttribute('aria-hidden', 'false');
    if (dot) dot.style.display = 'none';
    document.getElementById('ym-launcher-icon').innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
           viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
      </svg>`;
    scrollToBottom();
    setTimeout(() => document.getElementById('ym-input')?.focus(), 300);
  }

  function closeChat() {
    isOpen = false;
    const win = document.getElementById('ym-chat-window');
    win.classList.remove('ym-open');
    win.setAttribute('aria-hidden', 'true');
    document.getElementById('ym-launcher-icon').innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"
           viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round"
          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14
             a2 2 0 012 2v8a2 2 0 01-2 2h-5l-3 3-3-3z"/>
      </svg>`;
  }

  /* ─────────────────────────────────────────────────────────────
     ENVOI D'UN MESSAGE
  ───────────────────────────────────────────────────────────── */
  async function handleSend() {
    if (isWaiting) return;

    const input = document.getElementById('ym-input');
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    input.style.height = 'auto';

    // Masque les chips dès le premier message
    document.getElementById('ym-chips-container').style.display = 'none';

    // Affiche le message utilisateur
    appendUserMessage(text);

    // Ajoute à l'historique
    conversationHistory.push({ role: 'user', content: text });

    // Tronque l'historique pour ne garder que les N derniers messages
    if (conversationHistory.length > CONFIG.historyLength) {
      conversationHistory = conversationHistory.slice(-CONFIG.historyLength);
    }

    // Désactive l'interface le temps de la réponse
    setWaiting(true);

    // Affiche le typing indicator
    const typingId = showTypingIndicator();

    try {
      const reply = await callGroqProxy(conversationHistory);

      // Supprime le typing indicator
      removeTypingIndicator(typingId);

      // Affiche la réponse
      appendBotMessage(reply);

      // Ajoute la réponse à l'historique
      conversationHistory.push({ role: 'assistant', content: reply });

    } catch (err) {
      removeTypingIndicator(typingId);
      appendErrorMessage(err.message);
    } finally {
      setWaiting(false);
    }
  }

  /* ─────────────────────────────────────────────────────────────
     APPEL AU PROXY GROQ (server.js → POST /api/chat)
  ───────────────────────────────────────────────────────────── */
  async function callGroqProxy(messages) {
    const response = await fetch(CONFIG.apiEndpoint, {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ messages })
    });

    if (!response.ok) {
      let errMsg = `Erreur serveur (${response.status})`;
      try {
        const errData = await response.json();
        if (errData.error) errMsg = errData.error;
      } catch (_) { /* ignore */ }
      throw new Error(errMsg);
    }

    const data = await response.json();
    return data.content;
  }

  /* ─────────────────────────────────────────────────────────────
     RENDU DES MESSAGES
  ───────────────────────────────────────────────────────────── */
  function appendUserMessage(text) {
    const container = document.getElementById('ym-messages');
    const el = document.createElement('div');
    el.className = 'ym-msg ym-msg-user';
    el.textContent = text;
    container.appendChild(el);
    scrollToBottom();
  }

  function appendBotMessage(markdown) {
    const container = document.getElementById('ym-messages');
    const el = document.createElement('div');
    el.className = 'ym-msg ym-msg-bot';
    el.innerHTML = renderMarkdown(markdown);
    container.appendChild(el);
    scrollToBottom();
  }

  function appendErrorMessage(message) {
    const container = document.getElementById('ym-messages');
    const el = document.createElement('div');
    el.className = 'ym-msg ym-msg-error';
    el.innerHTML = `⚠️ <strong>Une erreur est survenue :</strong><br>${escapeHtml(message)}<br><br>Vérifiez que le serveur est démarré (<code>node server.js</code>) et que votre clé Groq est correcte dans le fichier <code>.env</code>.`;
    container.appendChild(el);
    scrollToBottom();
  }

  /* ─────────────────────────────────────────────────────────────
     TYPING INDICATOR
  ───────────────────────────────────────────────────────────── */
  function showTypingIndicator() {
    const id = 'ym-typing-' + Date.now();
    const container = document.getElementById('ym-messages');
    const el = document.createElement('div');
    el.id = id;
    el.className = 'ym-msg ym-msg-bot ym-typing';
    el.innerHTML = `<span></span><span></span><span></span>`;
    container.appendChild(el);
    scrollToBottom();
    return id;
  }

  function removeTypingIndicator(id) {
    document.getElementById(id)?.remove();
  }

  /* ─────────────────────────────────────────────────────────────
     UTILITAIRES
  ───────────────────────────────────────────────────────────── */
  function setWaiting(val) {
    isWaiting = val;
    const input   = document.getElementById('ym-input');
    const sendBtn = document.getElementById('ym-send-btn');
    if (input)   input.disabled   = val;
    if (sendBtn) sendBtn.disabled = val;
    if (sendBtn) sendBtn.style.opacity = val ? '0.5' : '1';
  }

  function scrollToBottom() {
    const container = document.getElementById('ym-messages');
    if (container) container.scrollTop = container.scrollHeight;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Rendu Markdown basique : gras, italique, listes, sauts de ligne.
   * N'utilise pas de lib externe pour garder le widget léger.
   */
  function renderMarkdown(text) {
    return escapeHtml(text)
      // Gras : **texte**
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      // Italique : *texte*
      .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
      // Listes avec •
      .replace(/^[•\-]\s(.+)$/gm, '<li>$1</li>')
      // Listes avec numéros
      .replace(/^\d+\.\s(.+)$/gm, '<li>$1</li>')
      // Entoure les <li> consécutifs d'un <ul>
      .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
      // Sauts de ligne → <br>
      .replace(/\n/g, '<br>');
  }

  /* ─────────────────────────────────────────────────────────────
     STYLES CSS INJECTÉS DYNAMIQUEMENT
  ───────────────────────────────────────────────────────────── */
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      /* ═══════════════════════════════════════════════════
         YOUSSEF MOTORS — WIDGET ASSISTANT IA
      ═══════════════════════════════════════════════════ */
      #ym-assistant { position: fixed; bottom: 24px; right: 24px; z-index: 9999; font-family: system-ui, -apple-system, sans-serif; }

      /* ── Bouton lanceur ── */
      #ym-launcher {
        width: 60px; height: 60px; border-radius: 50%;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        color: #0f172a; border: none; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 20px rgba(245,158,11,0.5);
        transition: transform .2s, box-shadow .2s;
        position: relative;
      }
      #ym-launcher:hover { transform: scale(1.08); box-shadow: 0 6px 28px rgba(245,158,11,0.65); }
      #ym-launcher:active { transform: scale(0.96); }

      #ym-notif-dot {
        position: absolute; top: 4px; right: 4px;
        width: 12px; height: 12px; border-radius: 50%;
        background: #ef4444; border: 2px solid #fff;
        display: none;
      }

      /* ── Fenêtre de chat ── */
      #ym-chat-window {
        position: absolute; bottom: 76px; right: 0;
        width: 360px; max-height: 580px;
        background: #0f172a; border-radius: 16px;
        border: 1px solid rgba(245,158,11,0.25);
        box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        display: flex; flex-direction: column;
        overflow: hidden;
        opacity: 0; transform: scale(0.92) translateY(12px); pointer-events: none;
        transform-origin: bottom right;
        transition: opacity .25s ease, transform .25s ease;
      }
      #ym-chat-window.ym-open {
        opacity: 1; transform: scale(1) translateY(0); pointer-events: all;
      }
      @media (max-width: 420px) {
        #ym-chat-window { width: calc(100vw - 32px); right: -8px; }
        #ym-assistant   { bottom: 16px; right: 16px; }
      }

      /* ── En-tête ── */
      #ym-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 14px 16px;
        background: linear-gradient(135deg, #1e293b, #0f172a);
        border-bottom: 1px solid rgba(245,158,11,0.2);
        flex-shrink: 0;
      }
      #ym-header-info { display: flex; align-items: center; gap: 10px; }
      #ym-avatar {
        width: 40px; height: 40px; border-radius: 50%;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        display: flex; align-items: center; justify-content: center;
        font-size: 20px; flex-shrink: 0;
      }
      #ym-header-name { font-size: 15px; font-weight: 700; color: #f1f5f9; }
      #ym-header-status {
        display: flex; align-items: center; gap: 5px;
        font-size: 11px; color: #94a3b8; margin-top: 1px;
      }
      #ym-status-dot {
        width: 7px; height: 7px; border-radius: 50%;
        background: #22c55e; animation: ym-pulse 2s infinite;
      }
      @keyframes ym-pulse {
        0%,100% { opacity:1; transform:scale(1); }
        50%      { opacity:.6; transform:scale(1.3); }
      }
      #ym-close-btn {
        background: none; border: none; cursor: pointer;
        color: #94a3b8; padding: 4px; border-radius: 6px;
        transition: color .2s, background .2s;
      }
      #ym-close-btn:hover { color: #f1f5f9; background: rgba(255,255,255,0.08); }

      /* ── Messages ── */
      #ym-messages {
        flex: 1; overflow-y: auto; padding: 16px;
        display: flex; flex-direction: column; gap: 10px;
        scroll-behavior: smooth;
      }
      #ym-messages::-webkit-scrollbar { width: 4px; }
      #ym-messages::-webkit-scrollbar-thumb { background: #334155; border-radius: 2px; }

      .ym-msg {
        max-width: 86%; padding: 10px 14px;
        border-radius: 14px; font-size: 14px; line-height: 1.55;
        word-break: break-word; animation: ym-fadein .2s ease;
      }
      @keyframes ym-fadein { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }

      .ym-msg-user {
        align-self: flex-end;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        color: #0f172a; font-weight: 500; border-radius: 14px 14px 2px 14px;
      }
      .ym-msg-bot {
        align-self: flex-start;
        background: #1e293b; color: #e2e8f0;
        border-radius: 14px 14px 14px 2px;
        border: 1px solid rgba(245,158,11,0.12);
      }
      .ym-msg-bot ul { margin: 6px 0 0 0; padding-left: 18px; }
      .ym-msg-bot li { margin: 3px 0; }
      .ym-msg-bot strong { color: #fbbf24; }

      .ym-msg-error {
        align-self: stretch;
        background: rgba(239,68,68,0.12); color: #fca5a5;
        border: 1px solid rgba(239,68,68,0.3); border-radius: 10px;
        font-size: 13px; padding: 10px 12px;
      }
      .ym-msg-error code { background: rgba(255,255,255,0.1); padding: 1px 4px; border-radius: 4px; font-size: 12px; }

      /* ── Typing indicator ── */
      .ym-typing {
        display: flex; align-items: center; gap: 5px;
        padding: 12px 16px !important;
      }
      .ym-typing span {
        width: 7px; height: 7px; border-radius: 50%;
        background: #94a3b8; display: inline-block;
        animation: ym-bounce 1.3s infinite ease-in-out;
      }
      .ym-typing span:nth-child(2) { animation-delay: .15s; }
      .ym-typing span:nth-child(3) { animation-delay: .3s; }
      @keyframes ym-bounce {
        0%,80%,100% { transform: translateY(0); }
        40%          { transform: translateY(-6px); }
      }

      /* ── Chips ── */
      #ym-chips-container {
        display: flex; flex-wrap: wrap; gap: 6px;
        padding: 0 12px 10px; flex-shrink: 0;
      }
      .ym-chip {
        background: rgba(245,158,11,0.1); color: #fbbf24;
        border: 1px solid rgba(245,158,11,0.3);
        border-radius: 20px; padding: 5px 12px; font-size: 12px;
        cursor: pointer; transition: background .2s, transform .15s;
        white-space: nowrap;
      }
      .ym-chip:hover { background: rgba(245,158,11,0.22); transform: translateY(-1px); }

      /* ── Zone de saisie ── */
      #ym-input-area {
        display: flex; align-items: flex-end; gap: 8px;
        padding: 10px 12px 12px;
        background: #1e293b;
        border-top: 1px solid rgba(245,158,11,0.15);
        flex-shrink: 0;
      }
      #ym-input {
        flex: 1; background: #0f172a; color: #e2e8f0;
        border: 1px solid rgba(245,158,11,0.2); border-radius: 10px;
        padding: 9px 12px; font-size: 14px; resize: none;
        outline: none; font-family: inherit; min-height: 38px;
        max-height: 120px; overflow-y: auto;
        transition: border-color .2s;
        scrollbar-width: thin;
      }
      #ym-input:focus { border-color: rgba(245,158,11,0.5); }
      #ym-input:disabled { opacity: 0.5; cursor: not-allowed; }
      #ym-input::placeholder { color: #64748b; }

      #ym-send-btn {
        width: 38px; height: 38px; border-radius: 10px;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        color: #0f172a; border: none; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        transition: transform .15s, opacity .2s; flex-shrink: 0;
      }
      #ym-send-btn:hover:not(:disabled) { transform: scale(1.08); }
      #ym-send-btn:disabled { cursor: not-allowed; }

      /* ── Pied de page ── */
      #ym-footer {
        text-align: center; font-size: 10px; color: #475569;
        padding: 6px 12px 10px; flex-shrink: 0;
      }
      #ym-footer a { color: #64748b; text-decoration: none; }
      #ym-footer a:hover { color: #fbbf24; }
    `;
    document.head.appendChild(style);
  }

  /* ─────────────────────────────────────────────────────────────
     INITIALISATION
  ───────────────────────────────────────────────────────────── */
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', injectWidget);
    } else {
      injectWidget();
    }
  }

  init();

})();
