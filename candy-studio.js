/* =========================================================================
 * LUCKY CASH — OSOBNY MODUŁ CANDY 3D & STUDIO PNG (PEŁNE KAFELKI 540x460)
 * Plik leży na GitHubie obok index.html (./candy-studio.js)
 * ========================================================================= */
(function () {
  "use strict";

  /* Wstrzyknięcie stylów Candy 3D bezpośrednio do <head> */
  (function injectCandyStylesheet() {
    var oldSt = document.getElementById("lcCandyThemeCss");
    if (oldSt && oldSt.parentNode) oldSt.parentNode.removeChild(oldSt);
    var st = document.createElement("style");
    st.id = "lcCandyThemeCss";
    st.textContent = [
      "@keyframes lcCandyLedPulse {",
      "  0%, 100% { transform: scale(1); opacity: 1; }",
      "  50% { transform: scale(1.18); opacity: 0.82; }",
      "}",
      "@keyframes lcCandyCornerPulse {",
      "  0%, 100% { transform: scale(1); box-shadow: inset 0 2px 3px rgba(255,255,255,0.92), 0 0 0 0 rgba(244,63,94,0.48), 0 3px 8px rgba(190,18,60,0.38); }",
      "  55% { transform: scale(1.08); box-shadow: inset 0 2px 3px rgba(255,255,255,0.92), 0 0 0 5px rgba(244,63,94,0), 0 4px 10px rgba(245,158,11,0.52); }",
      "}",
      ".hdr-candy-toggle {",
      "  position: relative;",
      "  width: 38px;",
      "  height: 38px;",
      "  padding: 0;",
      "  border-radius: 50%;",
      "  border: 1.5px solid rgba(244, 114, 182, 0.60);",
      "  background: linear-gradient(180deg, #FFE4EF 0%, #F472B6 100%);",
      "  box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.92), 0 4px 10px rgba(219, 39, 119, 0.30);",
      "  font-size: 18px;",
      "  line-height: 1;",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  cursor: pointer;",
      "  transition: transform 0.1s ease, filter 0.14s ease;",
      "}",
      ".hdr-candy-toggle:active { transform: scale(0.91); }",
      "body:not(.lc-candy-mode) .hdr-candy-toggle {",
      "  background: linear-gradient(180deg, rgba(58, 28, 54, 0.92) 0%, rgba(24, 14, 28, 0.96) 100%);",
      "  border-color: rgba(244, 114, 182, 0.45);",
      "  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 4px 12px rgba(0, 0, 0, 0.45);",
      "}",
      "@media (max-width: 386px) {",
      "  .hdr-candy-toggle { width: 34px; height: 34px; font-size: 16px; }",
      "}",
      "",
      ".candy-only-el { display: none !important; }",
      "body.lc-candy-mode .candy-only-el { display: flex !important; }",
      "",
      "/* ===== ZMIENNE I TŁO APLIKACJI W STYLU CANDY 3D ===== */",
      "body.lc-candy-mode {",
      "  --candy-logo-scale: 1;",
      "  --candy-full-tile-scale: 1.05;",
      "  --candy-sn-bottom: 8px;",
      "  --candy-sn-ox: 0px;",
      "  --candy-gold-r1: 5.5px;",
      "  --candy-gold-r2: 12.5px;",
      "  --candy-mach-ico-px: 66px;",
      "  --candy-btn-ico-scale: 1;",
      "  --candy-bg-tint-top: #FFE1EE;",
      "  --candy-bg-tint-mid: #FCEBF7;",
      "  --candy-bg-tint-bot: #F9E5F3;",
      "  --candy-bg-custom-img: none;",
      "  --candy-bg-custom-size: cover;",
      "  --candy-bg-custom-rep: no-repeat;",
      "  --candy-punkt-bg-img: none;",
      "  --candy-tile-start-bg: none;",
      "  --candy-tile-read-bg: none;",
      "  --candy-tile-done-bg: none;",
      "  --candy-tile-sel-bg: none;",
      "  color-scheme: light;",
      "  background: var(--candy-bg-tint-top) !important;",
      "  color: #2A1934 !important;",
      "  font-family: \"Nunito\", \"Plus Jakarta Sans\", -apple-system, BlinkMacSystemFont, sans-serif;",
      "}",
      "",
      "body.lc-candy-mode .pref-drawer,",
      "body.lc-iosbank-mode .pref-drawer {",
      "  color-scheme: dark;",
      "  color: #F8FAFC !important;",
      "}",
      "",
      "body.lc-candy-mode .screen--select.is-prefs-open.has-live-preview .select-scroll {",
      "  position: relative;",
      "  display: block !important;",
      "  height: 248px !important;",
      "  max-height: 36dvh !important;",
      "  padding: 9px 15px 18px !important;",
      "  border-bottom: 2px solid rgba(236, 72, 153, 0.35) !important;",
      "  overflow-y: auto;",
      "}",
      "body.lc-candy-mode .screen--select.is-prefs-open.has-live-preview .select-top-controls {",
      "  display: flex !important;",
      "  margin-bottom: 8px;",
      "}",
      "body.lc-candy-mode .screen--select.is-prefs-open.has-live-preview .status-strip-sticky {",
      "  display: block !important;",
      "  position: relative;",
      "  top: 0;",
      "  margin-bottom: 8px;",
      "}",
      "",
      "body.lc-candy-mode .app-frame,",
      "body.lc-candy-mode .screen--select,",
      "body.lc-candy-mode .screen--entry {",
      "  background:",
      "    radial-gradient(130px 130px at 7% 16%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 72%),",
      "    radial-gradient(160px 160px at 94% 24%, rgba(196, 181, 253, 0.34) 0%, rgba(196, 181, 253, 0) 72%),",
      "    radial-gradient(150px 150px at 9% 70%, rgba(167, 243, 208, 0.30) 0%, rgba(167, 243, 208, 0) 74%),",
      "    radial-gradient(170px 170px at 92% 84%, rgba(251, 207, 232, 0.54) 0%, rgba(251, 207, 232, 0) 74%),",
      "    linear-gradient(180deg, var(--candy-bg-tint-top) 0%, var(--candy-bg-tint-mid) 46%, #FFF5FA 74%, var(--candy-bg-tint-bot) 100%) !important;",
      "}",
      "body.lc-candy-mode.has-candy-bg-png .app-frame,",
      "body.lc-candy-mode.has-candy-bg-png .screen--select,",
      "body.lc-candy-mode.has-candy-bg-png .screen--entry {",
      "  background-color: var(--candy-bg-tint-top) !important;",
      "  background-image: var(--candy-bg-custom-img) !important;",
      "  background-size: var(--candy-bg-custom-size) !important;",
      "  background-repeat: var(--candy-bg-custom-rep) !important;",
      "  background-position: center top !important;",
      "}",
      "body.lc-candy-mode .app-bg-tex-layer,",
      "body.lc-candy-mode .app-bg-perimeter-svg {",
      "  display: none !important;",
      "}",
      "",
      "/* ===== GÓRNY PASEK I WŁASNE LOGO PNG ===== */",
      "body.lc-candy-mode .select-header {",
      "  background: rgba(255, 229, 241, 0.86) !important;",
      "  backdrop-filter: blur(16px);",
      "  -webkit-backdrop-filter: blur(16px);",
      "  border-bottom: 1.5px solid rgba(255, 255, 255, 0.84) !important;",
      "  box-shadow: 0 4px 16px rgba(194, 120, 168, 0.14) !important;",
      "  padding-bottom: 9px;",
      "}",
      "body.lc-candy-mode .select-header .brand-row { justify-content: space-between; }",
      "body.lc-candy-mode .select-header .header-actions { margin-left: auto; }",
      "body.lc-candy-mode .select-header .brand-title {",
      "  font-family: \"Fredoka\", \"Nunito\", sans-serif !important;",
      "  font-size: 18px !important;",
      "  font-weight: 700 !important;",
      "  letter-spacing: 0.03em !important;",
      "  background: linear-gradient(90deg, #EC4899 0%, #F59E0B 48%, #8B5CF6 100%) !important;",
      "  -webkit-background-clip: text !important;",
      "  background-clip: text !important;",
      "  -webkit-text-fill-color: transparent !important;",
      "  filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.92)) !important;",
      "}",
      "body.lc-candy-mode .select-header .brand-gold-rule { display: none !important; }",
      "",
      ".candy-hdr-logo-img {",
      "  display: none !important;",
      "  height: calc(30px * var(--candy-logo-scale, 1));",
      "  max-height: 54px;",
      "  width: auto;",
      "  max-width: 162px;",
      "  object-fit: contain;",
      "  pointer-events: none;",
      "  user-select: none;",
      "}",
      "body.lc-candy-mode.has-candy-logo-hdr .select-header .brand-title { display: none !important; }",
      "body.lc-candy-mode.has-candy-logo-hdr .candy-hdr-logo-img { display: block !important; }",
      "",
      ".candy-custom-logo-banner {",
      "  display: none !important;",
      "  width: 100%;",
      "  align-items: center;",
      "  justify-content: center;",
      "  padding: 2px 4px 3px;",
      "  pointer-events: none;",
      "  user-select: none;",
      "}",
      ".candy-custom-logo-banner img {",
      "  display: block;",
      "  height: calc(58px * var(--candy-logo-scale, 1));",
      "  max-height: 120px;",
      "  width: auto;",
      "  max-width: 100%;",
      "  object-fit: contain;",
      "  filter: drop-shadow(0 5px 11px rgba(178, 96, 152, 0.22));",
      "}",
      "body.lc-candy-mode.has-candy-logo-banner .select-header .brand-title { display: none !important; }",
      "body.lc-candy-mode.has-candy-logo-banner .candy-custom-logo-banner { display: flex !important; }",
      "",
      "body.lc-candy-mode .hdr-tool-btn,",
      "body.lc-candy-mode .sound-pill,",
      "body.lc-candy-mode .hdr-icon-btn,",
      "body.lc-candy-mode .hdr-candy-toggle {",
      "  border-width: 1.8px !important;",
      "  border-color: rgba(255, 255, 255, 0.92) !important;",
      "  box-shadow:",
      "    inset 0 3px 4px rgba(255, 255, 255, 0.92),",
      "    inset 0 -3px 5px rgba(0, 0, 0, 0.10),",
      "    0 5px 11px rgba(168, 100, 145, 0.24) !important;",
      "}",
      "body.lc-candy-mode #headerUndoBtn { background: linear-gradient(180deg, #FEF08A 0%, #FBBF24 100%) !important; color: #78350F !important; }",
      "body.lc-candy-mode #headerBackupBtn { background: linear-gradient(180deg, #FDE68A 0%, #F59E0B 100%) !important; color: #FFFFFF !important; }",
      "body.lc-candy-mode #headerSvgFolderBtn { background: linear-gradient(180deg, #A7F3D0 0%, #34D399 100%) !important; color: #FFFFFF !important; }",
      "body.lc-candy-mode #headerSoundBtn:not(.is-off) { background: linear-gradient(180deg, #FBCFE8 0%, #F472B6 100%) !important; color: #FFFFFF !important; }",
      "body.lc-candy-mode #headerSoundBtn.is-off { background: linear-gradient(180deg, #E2E8F0 0%, #CBD5E1 100%) !important; color: #475569 !important; }",
      "body.lc-candy-mode #togglePrefsBtn { background: linear-gradient(180deg, #E9D5FF 0%, #C084FC 100%) !important; color: #FFFFFF !important; }",
      "body.lc-candy-mode .hdr-status-dot,",
      "body.lc-candy-mode .sound-pill .snd-dot { border-color: #FFFFFF !important; }",
      "",
      ".candy-hdr-png-ico {",
      "  display: none !important;",
      "  width: calc(20.5px * var(--candy-btn-ico-scale, 1));",
      "  height: calc(20.5px * var(--candy-btn-ico-scale, 1));",
      "  max-width: 32px;",
      "  max-height: 32px;",
      "  object-fit: contain;",
      "  position: relative;",
      "  z-index: 2;",
      "  pointer-events: none;",
      "}",
      "body.lc-candy-mode .hdr-candy-toggle.has-candy-png .candy-toggle-emoji,",
      "body.lc-candy-mode .hdr-tool-btn.has-candy-png svg.tool-ico,",
      "body.lc-candy-mode .hdr-icon-btn.has-candy-png svg.gear-ico { display: none !important; }",
      "body.lc-candy-mode .hdr-candy-toggle.has-candy-png .candy-hdr-png-ico,",
      "body.lc-candy-mode .hdr-tool-btn.has-candy-png .candy-hdr-png-ico,",
      "body.lc-candy-mode .hdr-icon-btn.has-candy-png .candy-hdr-png-ico { display: block !important; }",
      "body.lc-candy-mode #headerSoundBtn.has-candy-png-on:not(.is-off) svg.snd-ico-on { display: none !important; }",
      "body.lc-candy-mode #headerSoundBtn.has-candy-png-on:not(.is-off) .candy-snd-png-on { display: block !important; }",
      "body.lc-candy-mode #headerSoundBtn.has-candy-png-off.is-off svg.snd-ico-off { display: none !important; }",
      "body.lc-candy-mode #headerSoundBtn.has-candy-png-off.is-off .candy-snd-png-off { display: block !important; }",
      "",
      "/* ===== KARTA PUNKTU ===== */",
      "body.lc-candy-mode .point-hero-btn {",
      "  height: 100px !important;",
      "  padding: 13px 17px 14px 19px !important;",
      "  border-radius: 22px !important;",
      "  background: linear-gradient(135deg, #FFF0F7 0%, #F1DFF9 50%, #DFC5F4 100%) !important;",
      "  border: 2.2px solid rgba(255, 255, 255, 0.95) !important;",
      "  box-shadow: inset 0 4px 8px rgba(255, 255, 255, 0.95), inset 0 -5px 10px rgba(162, 108, 198, 0.24), 0 10px 22px rgba(166, 114, 196, 0.25) !important;",
      "  filter: none !important;",
      "}",
      "body.lc-candy-mode.has-candy-punkt-png .point-hero-btn {",
      "  background: var(--candy-punkt-bg-img) center / 100% 100% no-repeat !important;",
      "  border-color: transparent !important;",
      "  box-shadow: 0 10px 22px rgba(166, 114, 196, 0.24) !important;",
      "}",
      "body.lc-candy-mode .point-hero-btn > svg#venueFrameSvg { display: none !important; }",
      "body.lc-candy-mode .ph-name {",
      "  font-family: \"Nunito\", \"Plus Jakarta Sans\", sans-serif !important;",
      "  font-size: 20px !important;",
      "  font-weight: 900 !important;",
      "  color: #241634 !important;",
      "  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.90) !important;",
      "}",
      "body.lc-candy-mode .ph-date { color: #634678 !important; font-weight: 800 !important; font-size: 12.2px !important; }",
      "body.lc-candy-mode .ph-date::before { background: #EC4899 !important; box-shadow: 0 0 6px rgba(236, 72, 153, 0.6) !important; }",
      "body.lc-candy-mode .ph-meta-share {",
      "  background: rgba(255, 255, 255, 0.68) !important;",
      "  border: 1px solid rgba(168, 85, 247, 0.30) !important;",
      "  color: #581C87 !important;",
      "  font-weight: 800 !important;",
      "}",
      "body.lc-candy-mode .ph-arrows-pill {",
      "  width: 36px !important;",
      "  height: 36px !important;",
      "  border-radius: 12px !important;",
      "  background: linear-gradient(180deg, #E9D5FF 0%, #C084FC 100%) !important;",
      "  border: 2px solid rgba(255, 255, 255, 0.94) !important;",
      "  color: #FFFFFF !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.88), 0 4px 10px rgba(147, 51, 234, 0.26) !important;",
      "}",
      "body.lc-candy-mode .ph-progress-track {",
      "  position: relative !important;",
      "  height: 9px !important;",
      "  border-radius: 999px !important;",
      "  background: rgba(168, 126, 196, 0.28) !important;",
      "  border: 1.5px solid rgba(255, 255, 255, 0.86) !important;",
      "  box-shadow: inset 0 2px 4px rgba(95, 55, 125, 0.20) !important;",
      "  overflow: visible !important;",
      "  gap: 0 !important;",
      "}",
      "body.lc-candy-mode .ph-seg-done {",
      "  border-radius: 999px 0 0 999px;",
      "  background: repeating-linear-gradient(-45deg, #6EE7B7 0px, #6EE7B7 7px, #93C5FD 7px, #93C5FD 14px, #F9A8D4 14px, #F9A8D4 21px) !important;",
      "  box-shadow: 0 0 8px rgba(244, 114, 182, 0.45) !important;",
      "}",
      "body.lc-candy-mode .ph-seg-read { background: linear-gradient(90deg, #FDE68A, #FDBA74) !important; }",
      "body.lc-candy-mode .ph-seg-init { background: transparent !important; }",
      "body.lc-candy-mode .ph-progress-track::after {",
      "  content: \"\";",
      "  position: absolute;",
      "  top: 50%;",
      "  left: clamp(5%, var(--candy-prog-pct, 16%), 96%);",
      "  transform: translate(-50%, -50%);",
      "  width: 18px;",
      "  height: 18px;",
      "  border-radius: 50%;",
      "  background: radial-gradient(circle at 32% 30%, #FFFFFF 0%, #E0F2FE 28%, #F5D0FE 56%, #D946EF 90%, #A21CAF 100%);",
      "  border: 2px solid rgba(255, 255, 255, 0.96);",
      "  box-shadow: 0 3px 8px rgba(162, 28, 175, 0.34);",
      "  pointer-events: none;",
      "  z-index: 4;",
      "}",
      "body.lc-candy-mode .ph-progress-lbl {",
      "  color: #4A2B63 !important;",
      "  font-size: 11.4px !important;",
      "  font-weight: 900 !important;",
      "  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.80);",
      "}",
      "",
      "body.lc-candy-mode .point-dropdown-card {",
      "  background: linear-gradient(180deg, #FFF5FA 0%, #F8E8F8 100%) !important;",
      "  border: 2px solid #FFFFFF !important;",
      "  box-shadow: 0 14px 30px rgba(168, 95, 152, 0.30) !important;",
      "}",
      "body.lc-candy-mode .pdd-search-input { background: #FFFFFF !important; border: 1.5px solid #E9D5FF !important; color: #2A1934 !important; }",
      "body.lc-candy-mode .pdd-fbtn { background: rgba(255, 255, 255, 0.80) !important; border-color: #E9D5FF !important; color: #6B4C7B !important; }",
      "body.lc-candy-mode .pdd-fbtn.is-on { background: linear-gradient(180deg, #FBCFE8 0%, #F472B6 100%) !important; border-color: #EC4899 !important; color: #FFFFFF !important; }",
      "body.lc-candy-mode .pdd-item { background: rgba(255, 255, 255, 0.86) !important; border: 1.5px solid rgba(233, 213, 255, 0.88) !important; color: #2A1934 !important; }",
      "body.lc-candy-mode .pdd-item.is-active { background: linear-gradient(135deg, #DCFCE7 0%, #CCFBF1 100%) !important; border-color: #34D399 !important; }",
      "body.lc-candy-mode .pdd-name { color: #261735 !important; }",
      "body.lc-candy-mode .pdd-sub { color: #6B537B !important; }",
      "body.lc-candy-mode .pdd-foot-btn { background: #FFFFFF !important; border-color: #E9D5FF !important; color: #4C1D95 !important; }",
      "",
      "/* ===== 3 KAFELKI FILTRÓW STATUSÓW ===== */",
      "body.lc-candy-mode .select-top-controls { margin-bottom: 9px !important; }",
      "body.lc-candy-mode .status-strip-sticky {",
      "  border-bottom: 1px solid rgba(236, 72, 153, 0.14) !important;",
      "  margin-bottom: 6px !important;",
      "  padding-top: 2px !important;",
      "  padding-bottom: 9px !important;",
      "}",
      "body.lc-candy-mode .status-strip-sticky.is-stuck {",
      "  background: rgba(255, 236, 245, 0.92) !important;",
      "  box-shadow: 0 6px 16px rgba(185, 115, 160, 0.18) !important;",
      "  padding-top: 7px !important;",
      "}",
      "body.lc-candy-mode .st-chip {",
      "  height: 58px !important;",
      "  border-radius: 15px !important;",
      "  flex-direction: column !important;",
      "  align-items: center !important;",
      "  justify-content: center !important;",
      "  padding: 8px 6px 6px !important;",
      "  gap: 4.5px !important;",
      "  overflow: hidden !important;",
      "}",
      "body.lc-candy-mode .st-chip svg.st-ico {",
      "  width: calc(19.5px * var(--candy-btn-ico-scale, 1)) !important;",
      "  height: calc(19.5px * var(--candy-btn-ico-scale, 1)) !important;",
      "  flex: 0 0 auto !important;",
      "  filter: none !important;",
      "}",
      ".candy-st-png-ico {",
      "  display: none !important;",
      "  width: calc(21px * var(--candy-btn-ico-scale, 1));",
      "  height: calc(21px * var(--candy-btn-ico-scale, 1));",
      "  max-width: 34px;",
      "  max-height: 34px;",
      "  object-fit: contain;",
      "  flex: 0 0 auto;",
      "  pointer-events: none;",
      "}",
      "body.lc-candy-mode .st-chip.has-candy-png svg.st-ico { display: none !important; }",
      "body.lc-candy-mode .st-chip.has-candy-png .candy-st-png-ico { display: block !important; }",
      "body.lc-candy-mode .st-chip .st-cnt {",
      "  position: absolute !important;",
      "  top: 5px !important;",
      "  right: 5.5px !important;",
      "  min-width: 21px !important;",
      "  height: 17.5px !important;",
      "  padding: 0 5.5px !important;",
      "  border-radius: 999px !important;",
      "  font-size: 9.8px !important;",
      "  font-weight: 900 !important;",
      "  line-height: 1 !important;",
      "}",
      "body.lc-candy-mode .st-chip[data-filter=\"to_init\"] {",
      "  background: linear-gradient(180deg, #E6ECFF 0%, #C9BCFE 100%) !important;",
      "  border: 2px solid rgba(255, 255, 255, 0.95) !important;",
      "  box-shadow: inset 0 3px 5px rgba(255, 255, 255, 0.88), 0 5px 12px rgba(139, 92, 246, 0.20) !important;",
      "}",
      "body.lc-candy-mode .st-chip[data-filter=\"to_init\"] .st-chip-lbl,",
      "body.lc-candy-mode .st-chip[data-filter=\"to_init\"] svg.st-ico { color: #312E81 !important; stroke: #4338CA !important; font-weight: 900 !important; }",
      "body.lc-candy-mode .st-chip[data-filter=\"to_init\"] .st-cnt { background: rgba(79, 70, 229, 0.85) !important; border: 1.5px solid #FFFFFF !important; color: #FFFFFF !important; }",
      "",
      "body.lc-candy-mode .st-chip[data-filter=\"to_read\"] {",
      "  background: linear-gradient(180deg, #FFE8EC 0%, #FDB0C0 100%) !important;",
      "  border: 2px solid rgba(255, 255, 255, 0.95) !important;",
      "  box-shadow: inset 0 3px 5px rgba(255, 255, 255, 0.88), 0 5px 12px rgba(244, 63, 94, 0.20) !important;",
      "}",
      "body.lc-candy-mode .st-chip[data-filter=\"to_read\"] .st-chip-lbl,",
      "body.lc-candy-mode .st-chip[data-filter=\"to_read\"] svg.st-ico { color: #881337 !important; stroke: #BE123C !important; font-weight: 900 !important; }",
      "body.lc-candy-mode .st-chip[data-filter=\"to_read\"] .st-cnt { background: rgba(225, 29, 72, 0.88) !important; border: 1.5px solid #FFFFFF !important; color: #FFFFFF !important; }",
      "",
      "body.lc-candy-mode .st-chip[data-filter=\"read_done\"] {",
      "  background: linear-gradient(180deg, #D8FBE8 0%, #8EF0B3 100%) !important;",
      "  border: 2px solid rgba(255, 255, 255, 0.95) !important;",
      "  box-shadow: inset 0 3px 5px rgba(255, 255, 255, 0.90), 0 5px 12px rgba(16, 185, 129, 0.20) !important;",
      "}",
      "body.lc-candy-mode .st-chip[data-filter=\"read_done\"] .st-chip-lbl,",
      "body.lc-candy-mode .st-chip[data-filter=\"read_done\"] svg.st-ico { color: #064E3B !important; stroke: #047857 !important; font-weight: 900 !important; }",
      "body.lc-candy-mode .st-chip[data-filter=\"read_done\"] .st-cnt { background: rgba(5, 150, 105, 0.88) !important; border: 1.5px solid #FFFFFF !important; color: #FFFFFF !important; }",
      "body.lc-candy-mode .st-chip.is-filter-on,",
      "body.lc-candy-mode .st-chip.is-target-hint {",
      "  transform: translateY(-1.5px);",
      "  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.42), 0 8px 16px rgba(168, 85, 247, 0.24) !important;",
      "}",
      "",
      "/* ===== DWUKOLUMNOWA SIATKA KAFELKÓW AUTOMATÓW 3D (PROPORCJE 516:435 + PEŁNE PNG 540x460) ===== */",
      "body.lc-candy-mode .machine-grid {",
      "  gap: 11px 10px !important;",
      "  padding-top: 6px !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile {",
      "  position: relative !important;",
      "  aspect-ratio: 516 / 435 !important;",
      "  min-height: 0 !important;",
      "  padding: 10px 9px 10px !important;",
      "  border-radius: 23px !important;",
      "  display: flex !important;",
      "  flex-direction: column !important;",
      "  align-items: center !important;",
      "  justify-content: space-between !important;",
      "  text-align: center !important;",
      "  gap: 3px !important;",
      "  overflow: visible !important;",
      "  filter: none !important;",
      "  border: 2.4px solid rgba(255, 255, 255, 0.92) !important;",
      "  transition: transform 0.13s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.16s ease, opacity 0.18s ease !important;",
      "}",
      "body.lc-candy-mode .machine-tile > svg.svg-frame-layer { display: none !important; }",
      "body.lc-candy-mode #machineGrid .machine-tile:not(.is-candy-full-png)::before {",
      "  content: \"\";",
      "  position: absolute;",
      "  top: 4px;",
      "  left: 7px;",
      "  right: 7px;",
      "  height: 46%;",
      "  border-radius: 17px 17px 62% 38% / 17px 17px 36px 24px;",
      "  background:",
      "    radial-gradient(24px 12px at 11% 18%, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0) 100%),",
      "    linear-gradient(168deg, rgba(255, 255, 255, 0.68) 0%, rgba(255, 255, 255, 0.18) 54%, rgba(255, 255, 255, 0) 100%);",
      "  pointer-events: none;",
      "  z-index: 1;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.candy-flav-0:not(.is-candy-full-png) {",
      "  background: linear-gradient(145deg, #D5FBF3 0%, #A7F3E6 56%, #88E6D7 100%) !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.85), inset 0 -6px 10px rgba(13, 148, 136, 0.22), 0 8px 17px rgba(20, 184, 166, 0.21) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.candy-flav-1:not(.is-candy-full-png) {",
      "  background: linear-gradient(135deg, #E9D5FF 0%, #F4E1FD 46%, #FEF08A 100%) !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.88), inset 0 -6px 10px rgba(147, 51, 234, 0.18), 0 8px 17px rgba(168, 85, 247, 0.20) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.candy-flav-2:not(.is-candy-full-png) {",
      "  background: linear-gradient(145deg, #FFE4EF 0%, #FBCFE8 46%, #F9A8D4 100%) !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.88), inset 0 -6px 10px rgba(219, 39, 119, 0.22), 0 8px 17px rgba(236, 72, 153, 0.22) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.candy-flav-3:not(.is-candy-full-png) {",
      "  background: linear-gradient(145deg, #CCFBF1 0%, #99F6E4 48%, #7DD3FC 100%) !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.86), inset 0 -6px 10px rgba(14, 116, 144, 0.21), 0 8px 17px rgba(14, 165, 233, 0.20) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.candy-flav-4:not(.is-candy-full-png) {",
      "  background: linear-gradient(135deg, #FEF9C3 0%, #FDE68A 52%, #FED7AA 100%) !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.90), inset 0 -6px 10px rgba(217, 119, 6, 0.20), 0 8px 17px rgba(245, 158, 11, 0.20) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.candy-flav-5:not(.is-candy-full-png) {",
      "  background: linear-gradient(145deg, #FFE8F3 0%, #F8D3EA 52%, #FBCFE8 100%) !important;",
      "  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.90), inset 0 -6px 10px rgba(190, 24, 93, 0.17), 0 8px 17px rgba(236, 72, 153, 0.19) !important;",
      "}",
      "",
      "body.lc-candy-mode.has-kafel-start #machineGrid .machine-tile:not(.is-candy-full-png).st-to_init:not(.is-selected) {",
      "  background: var(--candy-tile-start-bg) center / 100% 100% no-repeat !important;",
      "  border-color: transparent !important;",
      "  box-shadow: 0 8px 17px rgba(145, 92, 160, 0.22) !important;",
      "}",
      "body.lc-candy-mode.has-kafel-read #machineGrid .machine-tile:not(.is-candy-full-png).st-to_read:not(.is-selected) {",
      "  background: var(--candy-tile-read-bg) center / 100% 100% no-repeat !important;",
      "  border-color: transparent !important;",
      "  box-shadow: 0 8px 17px rgba(145, 92, 160, 0.22) !important;",
      "}",
      "body.lc-candy-mode.has-kafel-done #machineGrid .machine-tile:not(.is-candy-full-png).st-read_done:not(.is-selected) {",
      "  background: var(--candy-tile-done-bg) center / 100% 100% no-repeat !important;",
      "  border-color: transparent !important;",
      "  box-shadow: 0 8px 17px rgba(145, 92, 160, 0.22) !important;",
      "}",
      "body.lc-candy-mode.has-kafel-sel #machineGrid .machine-tile:not(.is-candy-full-png).is-selected {",
      "  background: var(--candy-tile-sel-bg) center / 100% 100% no-repeat !important;",
      "  border-color: transparent !important;",
      "  box-shadow: 0 12px 24px rgba(245, 158, 11, 0.34) !important;",
      "}",
      "body.lc-candy-mode.has-kafel-start #machineGrid .machine-tile:not(.is-candy-full-png).st-to_init:not(.is-selected)::before,",
      "body.lc-candy-mode.has-kafel-read #machineGrid .machine-tile:not(.is-candy-full-png).st-to_read:not(.is-selected)::before,",
      "body.lc-candy-mode.has-kafel-done #machineGrid .machine-tile:not(.is-candy-full-png).st-read_done:not(.is-selected)::before,",
      "body.lc-candy-mode.has-kafel-sel #machineGrid .machine-tile:not(.is-candy-full-png).is-selected::before { display: none !important; }",
      "",
      "/* ===== TRYB PEŁNEGO KAFELKA PNG UŻYTKOWNIKA (540x460 z marginesem ~2mm wokół 516x435) ===== */",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png {",
      "  padding: 0 !important;",
      "  background: transparent !important;",
      "  border: none !important;",
      "  border-color: transparent !important;",
      "  box-shadow: none !important;",
      "  overflow: visible !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png::before,",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png::after {",
      "  display: none !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png .mt-name {",
      "  display: none !important;",
      "}",
      "",
      ".candy-tile-ico {",
      "  position: relative;",
      "  z-index: 2;",
      "  width: var(--candy-mach-ico-px, 66px);",
      "  height: var(--candy-mach-ico-px, 66px);",
      "  flex: 0 0 var(--candy-mach-ico-px, 66px);",
      "  align-items: center;",
      "  justify-content: center;",
      "  margin-top: 1px;",
      "  pointer-events: none;",
      "  overflow: visible;",
      "  filter: drop-shadow(0 3px 4px rgba(59, 33, 56, 0.14));",
      "  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.18s ease, opacity 0.18s ease;",
      "}",
      ".candy-tile-ico img {",
      "  width: 100%;",
      "  height: 100%;",
      "  object-fit: contain;",
      "  display: block;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png .candy-tile-ico {",
      "  position: absolute !important;",
      "  inset: 0 !important;",
      "  width: 100% !important;",
      "  height: 100% !important;",
      "  flex: none !important;",
      "  margin: 0 !important;",
      "  z-index: 1 !important;",
      "  transform: scale(var(--candy-full-tile-scale, 1.05));",
      "  transform-origin: center center;",
      "  filter: drop-shadow(0 6px 11px rgba(42, 22, 56, 0.22));",
      "}",
      "",
      "body.lc-candy-mode #machineGrid .machine-tile:active {",
      "  transform: scale(0.95) !important;",
      "  transition: transform 0.09s cubic-bezier(0.34, 1.56, 0.64, 1) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png:active .candy-tile-ico {",
      "  filter:",
      "    brightness(1.07)",
      "    drop-shadow(0 0 4px rgba(254, 240, 138, 0.78))",
      "    drop-shadow(0 3px 7px rgba(42, 22, 56, 0.24)) !important;",
      "}",
      "",
      "body.lc-candy-mode.candy-dim-done #machineGrid .machine-tile.is-candy-full-png.st-read_done:not(.is-selected) .candy-tile-ico {",
      "  opacity: 0.72;",
      "  filter: saturate(0.76) brightness(0.96) drop-shadow(0 4px 8px rgba(42, 22, 56, 0.14));",
      "}",
      "body.lc-candy-mode.candy-dim-done #machineGrid .machine-tile:not(.is-candy-full-png).st-read_done:not(.is-selected) {",
      "  opacity: 0.78;",
      "}",
      "",
      "/* ZŁOTE PODŚWIETLENIE LED PO ZAZNACZENIU / KLIKNIĘCIU */",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png.is-selected {",
      "  transform: translateY(-2.5px) scale(1.02) !important;",
      "  z-index: 6 !important;",
      "  background: transparent !important;",
      "  border-color: transparent !important;",
      "  box-shadow: none !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png.is-selected .candy-tile-ico {",
      "  opacity: 1 !important;",
      "  filter:",
      "    brightness(1.04)",
      "    drop-shadow(0 0 2px rgba(255, 252, 235, 0.98))",
      "    drop-shadow(0 0 var(--candy-gold-r1, 5.5px) rgba(251, 191, 36, 0.96))",
      "    drop-shadow(0 0 var(--candy-gold-r2, 12.5px) rgba(245, 158, 11, 0.82))",
      "    drop-shadow(0 8px 16px rgba(146, 64, 14, 0.34)) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile:not(.is-candy-full-png).is-selected {",
      "  transform: translateY(-2.5px) scale(1.02) !important;",
      "  z-index: 6 !important;",
      "  opacity: 1 !important;",
      "  border-color: #FDE047 !important;",
      "  box-shadow:",
      "    0 0 0 2px rgba(255, 251, 235, 0.96),",
      "    0 0 var(--candy-gold-r1, 8px) rgba(251, 191, 36, 0.90),",
      "    0 0 var(--candy-gold-r2, 18px) rgba(245, 158, 11, 0.52),",
      "    inset 0 3px 6px rgba(255, 255, 255, 0.96),",
      "    0 12px 24px rgba(180, 83, 9, 0.28) !important;",
      "}",
      "",
      "/* ===== WYPUKŁY ZNACZEK 3D STATUSU U GÓRY PO PRAWEJ ===== */",
      ".candy-top-badge {",
      "  position: absolute;",
      "  top: 4px;",
      "  right: 5px;",
      "  z-index: 5;",
      "  pointer-events: none;",
      "  user-select: none;",
      "  border-radius: 999px;",
      "  align-items: center;",
      "  justify-content: center;",
      "  font-family: \"Nunito\", -apple-system, BlinkMacSystemFont, sans-serif;",
      "  font-weight: 900;",
      "  line-height: 1;",
      "  transition: transform 0.16s ease, opacity 0.16s ease;",
      "}",
      "body.lc-candy-mode.candy-badge-off #machineGrid .candy-top-badge {",
      "  display: none !important;",
      "}",
      "body.lc-candy-mode:not(.candy-badge-all) #machineGrid .machine-tile.st-to_init .candy-top-badge {",
      "  opacity: 0 !important;",
      "  transform: scale(0.4);",
      "}",
      "body.lc-candy-mode.candy-badge-all #machineGrid .machine-tile.st-to_init .candy-top-badge {",
      "  width: 14px;",
      "  height: 14px;",
      "  top: 5px;",
      "  right: 6px;",
      "  opacity: 1;",
      "  background: radial-gradient(circle at 32% 28%, #EEF2FF 0%, #818CF8 46%, #4F46E5 100%);",
      "  border: 1.8px solid #FFFFFF;",
      "  box-shadow: inset 0 1px 2px rgba(255,255,255,0.90), 0 2px 6px rgba(67, 56, 202, 0.36);",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.st-to_read .candy-top-badge {",
      "  width: 16px;",
      "  height: 16px;",
      "  top: 4px;",
      "  right: 5px;",
      "  opacity: 1;",
      "  background: radial-gradient(circle at 32% 28%, #FFFBEB 0%, #FBBF24 36%, #F43F5E 82%, #BE123C 100%);",
      "  border: 2px solid #FFFFFF;",
      "  animation: lcCandyCornerPulse 1.75s ease-in-out infinite;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.st-read_done .candy-top-badge {",
      "  width: 22px;",
      "  height: 22px;",
      "  top: 3px;",
      "  right: 4px;",
      "  opacity: 1;",
      "  background: linear-gradient(180deg, #6EE7B7 0%, #10B981 52%, #059669 100%);",
      "  border: 2px solid #FFFFFF;",
      "  color: #FFFFFF;",
      "  font-size: 12.2px;",
      "  text-shadow: 0 1px 1px rgba(4, 120, 87, 0.75);",
      "  box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.85), 0 3px 8px rgba(5, 150, 105, 0.42);",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.st-read_done .candy-top-badge::after {",
      "  content: \"✓\";",
      "}",
      "",
      "/* ===== NAZWA (DLA ZAPASOWYCH) ORAZ DOLNA SZKLANA KAPSUŁKA SN Z DIODĄ LED ===== */",
      "body.lc-candy-mode .machine-tile.is-native-svg:not(.is-candy-full-png) .mt-name,",
      "body.lc-candy-mode .machine-tile:not(.is-candy-full-png) .mt-name {",
      "  display: -webkit-box !important;",
      "  position: relative !important;",
      "  z-index: 3 !important;",
      "  font-family: \"Nunito\", \"Plus Jakarta Sans\", sans-serif !important;",
      "  font-size: 15px !important;",
      "  font-weight: 900 !important;",
      "  line-height: 1.14 !important;",
      "  letter-spacing: -0.01em !important;",
      "  color: #1A1228 !important;",
      "  -webkit-text-stroke: 0 transparent !important;",
      "  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.80) !important;",
      "  text-align: center !important;",
      "  margin: 1px 0 0 !important;",
      "  padding: 0 2px !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-meta-row {",
      "  display: inline-flex !important;",
      "  position: relative !important;",
      "  z-index: 4 !important;",
      "  justify-content: center !important;",
      "  align-items: center !important;",
      "  width: auto !important;",
      "  max-width: calc(100% - 10px) !important;",
      "  height: 19.5px !important;",
      "  padding: 0 8px 0 6.5px !important;",
      "  border-radius: 999px !important;",
      "  gap: 4.5px !important;",
      "  background: rgba(255, 255, 255, 0.84) !important;",
      "  backdrop-filter: blur(8px) saturate(1.25);",
      "  -webkit-backdrop-filter: blur(8px) saturate(1.25);",
      "  border: 1.35px solid rgba(255, 255, 255, 0.96) !important;",
      "  box-shadow: inset 0 1px 1.5px rgba(255, 255, 255, 0.98), 0 2.5px 7px rgba(15, 23, 42, 0.22) !important;",
      "  pointer-events: none !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-candy-full-png .mt-meta-row {",
      "  position: absolute !important;",
      "  left: 50% !important;",
      "  bottom: var(--candy-sn-bottom, 8px) !important;",
      "  transform: translateX(calc(-50% + var(--candy-sn-ox, 0px))) !important;",
      "  max-width: calc(100% - 14px) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-sn-wrap {",
      "  background: transparent !important;",
      "  border: none !important;",
      "  padding: 0 !important;",
      "  box-shadow: none !important;",
      "  gap: 4.5px !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-sn {",
      "  font-family: \"Nunito\", \"Plus Jakarta Sans\", sans-serif !important;",
      "  font-size: 10.6px !important;",
      "  font-weight: 900 !important;",
      "  letter-spacing: 0.01em !important;",
      "  color: #1E1630 !important;",
      "  -webkit-text-stroke: 0 transparent !important;",
      "  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.78) !important;",
      "  white-space: nowrap !important;",
      "}",
      "body.lc-candy-mode.candy-sn-dark #machineGrid .machine-tile .mt-meta-row {",
      "  background: rgba(15, 20, 34, 0.76) !important;",
      "  border-color: rgba(255, 255, 255, 0.36) !important;",
      "  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.16), 0 3px 8px rgba(0, 0, 0, 0.36) !important;",
      "}",
      "body.lc-candy-mode.candy-sn-dark #machineGrid .machine-tile .mt-sn {",
      "  color: #F8FAFC !important;",
      "  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile.is-selected .mt-meta-row {",
      "  border-color: #FDE047 !important;",
      "  box-shadow: 0 0 8px rgba(251, 191, 36, 0.60), 0 3px 8px rgba(15, 23, 42, 0.26) !important;",
      "}",
      "",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-st-dot {",
      "  width: 8.5px !important;",
      "  height: 8.5px !important;",
      "  flex: 0 0 8.5px !important;",
      "  border-radius: 50% !important;",
      "  border: 1.4px solid #FFFFFF !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-st-dot--to_init {",
      "  background: radial-gradient(circle at 35% 35%, #E0E7FF 0%, #6366F1 58%, #3730A3 100%) !important;",
      "  box-shadow: 0 0 5px rgba(99, 102, 241, 0.78) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-st-dot--to_read {",
      "  background: radial-gradient(circle at 35% 35%, #FEF3C7 0%, #F59E0B 48%, #E11D48 100%) !important;",
      "  box-shadow: 0 0 7px rgba(245, 158, 11, 0.95), 0 0 11px rgba(244, 63, 94, 0.55) !important;",
      "  animation: lcCandyLedPulse 1.55s ease-in-out infinite;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-st-dot--read_done {",
      "  background: radial-gradient(circle at 35% 35%, #D1FAE5 0%, #10B981 55%, #047857 100%) !important;",
      "  box-shadow: 0 0 6px rgba(16, 185, 129, 0.88) !important;",
      "}",
      "body.lc-candy-mode #machineGrid .machine-tile .mt-mult-tag {",
      "  padding: 0.5px 5px !important;",
      "  border-radius: 999px !important;",
      "  font-size: 9.2px !important;",
      "  font-weight: 900 !important;",
      "  background: rgba(139, 92, 246, 0.16) !important;",
      "  border: 1px solid rgba(139, 92, 246, 0.42) !important;",
      "  color: #5B21B6 !important;",
      "}",
      "body.lc-candy-mode.candy-sn-dark #machineGrid .machine-tile .mt-mult-tag {",
      "  background: rgba(251, 191, 36, 0.20) !important;",
      "  border-color: rgba(253, 224, 71, 0.50) !important;",
      "  color: #FEF08A !important;",
      "}",
      "body.lc-candy-mode .machine-tile.tstyle-smoked_pill::after { display: none !important; }",
      "",
      "/* ===== DOLNY DOCK 3 PRZYCISKÓW ===== */",
      "body.lc-candy-mode .select-dock-footer {",
      "  background: rgba(255, 234, 244, 0.92) !important;",
      "  border-top: 2px solid rgba(255, 255, 255, 0.94) !important;",
      "  box-shadow: 0 -8px 24px rgba(186, 114, 162, 0.22) !important;",
      "}",
      "body.lc-candy-mode .lc-mode-btn { border-radius: 19px !important; border: 2.2px solid rgba(255, 255, 255, 0.95) !important; }",
      "body.lc-candy-mode .lc-mode-btn::after { border-color: rgba(255, 255, 255, 0.45) !important; }",
      "body.lc-candy-mode .lc-mode-btn svg {",
      "  width: calc(20px * var(--candy-btn-ico-scale, 1)) !important;",
      "  height: calc(20px * var(--candy-btn-ico-scale, 1)) !important;",
      "}",
      ".candy-dock-png-ico {",
      "  display: none !important;",
      "  width: calc(23px * var(--candy-btn-ico-scale, 1));",
      "  height: calc(23px * var(--candy-btn-ico-scale, 1));",
      "  max-width: 36px;",
      "  max-height: 36px;",
      "  object-fit: contain;",
      "  position: relative;",
      "  z-index: 3;",
      "  pointer-events: none;",
      "}",
      "body.lc-candy-mode .lc-mode-btn.has-candy-png svg { display: none !important; }",
      "body.lc-candy-mode .lc-mode-btn.has-candy-png .candy-dock-png-ico { display: block !important; }",
      "body.lc-candy-mode #launchServiceBtn {",
      "  background: linear-gradient(180deg, #CCFBF1 0%, #86EFAC 100%) !important;",
      "  color: #064E3B !important;",
      "  box-shadow: inset 0 3px 6px rgba(255, 255, 255, 0.92), 0 6px 14px rgba(16, 185, 129, 0.24) !important;",
      "}",
      "body.lc-candy-mode #launchServiceBtn svg { stroke: #047857 !important; filter: none !important; }",
      "body.lc-candy-mode #openManageBtn {",
      "  background: linear-gradient(180deg, #FEF3C7 0%, #FDE047 100%) !important;",
      "  color: #78350F !important;",
      "  box-shadow: inset 0 3px 6px rgba(255, 255, 255, 0.92), 0 6px 14px rgba(245, 158, 11, 0.24) !important;",
      "}",
      "body.lc-candy-mode #openManageBtn svg { stroke: #92400E !important; filter: none !important; }",
      "body.lc-candy-mode #openSettleBtn {",
      "  background: linear-gradient(180deg, #FCE7F3 0%, #F472B6 100%) !important;",
      "  color: #831843 !important;",
      "  box-shadow: inset 0 3px 6px rgba(255, 255, 255, 0.92), 0 6px 14px rgba(236, 72, 153, 0.26) !important;",
      "}",
      "body.lc-candy-mode #openSettleBtn svg { stroke: #9D174D !important; filter: none !important; }",
      "body.lc-candy-mode .lc-mode-btn .lbl { text-shadow: 0 1px 0 rgba(255, 255, 255, 0.76) !important; font-weight: 900 !important; }",
      "body.lc-candy-mode .bqd-btn {",
      "  background: rgba(255, 255, 255, 0.86) !important;",
      "  border: 1.5px solid #FBCFE8 !important;",
      "  color: #581C87 !important;",
      "  box-shadow: 0 4px 10px rgba(185, 115, 160, 0.15) !important;",
      "}",
      "body.lc-candy-mode .pwa-hint { background: rgba(255, 255, 255, 0.80) !important; border-color: #F9A8D4 !important; color: #6B21A8 !important; }",
      "body.lc-candy-mode .bottom-photo-scaler {",
      "  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(252, 238, 248, 0.95) 100%) !important;",
      "  border: 2px solid #FFFFFF !important;",
      "  box-shadow: 0 8px 20px rgba(180, 114, 164, 0.20) !important;",
      "}",
      "body.lc-candy-mode .bps-title { color: #9D174D !important; }",
      "body.lc-candy-mode .bps-lbl { color: #3B1D54 !important; }",
      "body.lc-candy-mode .bps-val { color: #7E22CE !important; }",
      "body.lc-candy-mode .bps-mini-btn,",
      "body.lc-candy-mode .bps-preset-chip,",
      "body.lc-candy-mode .bps-mode-tabs { background: #FFFFFF !important; border-color: #E9D5FF !important; color: #4C1D95 !important; }",
      "body.lc-candy-mode .bps-tab-btn.is-on,",
      "body.lc-candy-mode .bps-preset-chip.is-on {",
      "  background: linear-gradient(180deg, #FBCFE8 0%, #F472B6 100%) !important;",
      "  color: #FFFFFF !important;",
      "  border-color: #EC4899 !important;",
      "}",
      "",
      "/* ===== EKRAN 2 (WPISYWANIE LICZNIKÓW) I OKNA MODALNE ===== */",
      "body.lc-candy-mode .ico-box.has-candy-custom-ico { overflow: visible !important; }",
      "body.lc-candy-mode .hdr-icon.is-candy-custom-ico { width: 34px !important; height: 34px !important; object-fit: contain !important; }",
      "body.lc-candy-mode .hdr-icon[data-lc-ico=\"karta\"].is-candy-custom-ico,",
      "body.lc-candy-mode .hdr-icon--banknot.is-candy-custom-ico { width: 38px !important; height: 26px !important; object-fit: contain !important; }",
      "body.lc-candy-mode .entry-header {",
      "  background: rgba(255, 232, 243, 0.92) !important;",
      "  border-bottom: 2px solid rgba(255, 255, 255, 0.92) !important;",
      "  box-shadow: 0 4px 14px rgba(185, 115, 160, 0.18) !important;",
      "}",
      "body.lc-candy-mode .entry-title-only { color: #261735 !important; font-weight: 900 !important; }",
      "body.lc-candy-mode .entry-back { color: #9D174D !important; font-weight: 800 !important; }",
      "body.lc-candy-mode .section-head h2 { color: #3B1D54 !important; }",
      "body.lc-candy-mode .section-meta { color: #7E5A9B !important; }",
      "body.lc-candy-mode .ti-card,",
      "body.lc-candy-mode .lcm-card,",
      "body.lc-candy-mode .split-card,",
      "body.lc-candy-mode .summary-card {",
      "  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(253, 242, 250, 0.96) 100%) !important;",
      "  border: 2px solid #FFFFFF !important;",
      "  box-shadow: 0 8px 20px rgba(180, 114, 164, 0.18) !important;",
      "  color: #261735 !important;",
      "}",
      "body.lc-candy-mode .ti-head-title,",
      "body.lc-candy-mode .row-title,",
      "body.lc-candy-mode .sum-row strong { color: #261735 !important; }",
      "body.lc-candy-mode .ti-head-sub,",
      "body.lc-candy-mode .row-sub,",
      "body.lc-candy-mode .pf-lbl,",
      "body.lc-candy-mode .sum-row { color: #6B537B !important; }",
      "body.lc-candy-mode .ti-row,",
      "body.lc-candy-mode .prize-item,",
      "body.lc-candy-mode .ti-card-head { border-color: rgba(216, 180, 254, 0.36) !important; }",
      "body.lc-candy-mode .val-field {",
      "  background: #FFFFFF !important;",
      "  border: 2px solid #E9D5FF !important;",
      "  color: #1F152E !important;",
      "  box-shadow: inset 0 2px 5px rgba(139, 92, 246, 0.10) !important;",
      "}",
      "body.lc-candy-mode .val-field.is-empty .val-num { color: #A78BFA !important; }",
      "body.lc-candy-mode .val-field.is-focused {",
      "  background: #FFFDF7 !important;",
      "  border-color: #F59E0B !important;",
      "  box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.36) !important;",
      "}",
      "body.lc-candy-mode .cta-btn {",
      "  border-radius: 999px !important;",
      "  border: 2px solid rgba(255, 255, 255, 0.95) !important;",
      "  background: linear-gradient(180deg, #6EE7B7 0%, #10B981 100%) !important;",
      "  color: #042F2E !important;",
      "  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.65);",
      "  box-shadow: inset 0 3px 6px rgba(255, 255, 255, 0.85), 0 8px 20px rgba(16, 185, 129, 0.32) !important;",
      "}",
      "body.lc-candy-mode .custom-kbd {",
      "  background: linear-gradient(180deg, #FCE7F3 0%, #F3E8FF 100%) !important;",
      "  border-top: 2px solid #FFFFFF !important;",
      "  box-shadow: 0 -8px 24px rgba(168, 95, 152, 0.22) !important;",
      "}",
      "body.lc-candy-mode .k-btn {",
      "  background: linear-gradient(180deg, #FFFFFF 0%, #FDF2F8 100%) !important;",
      "  border: 1.8px solid #FBCFE8 !important;",
      "  color: #2A1934 !important;",
      "  border-radius: 16px !important;",
      "  box-shadow: inset 0 2px 3px #FFFFFF, 0 4px 8px rgba(190, 120, 165, 0.18) !important;",
      "}",
      "body.lc-candy-mode .k-btn--fn { background: linear-gradient(180deg, #E9D5FF 0%, #DDD6FE 100%) !important; border-color: #C4B5FD !important; color: #4C1D95 !important; }",
      "body.lc-candy-mode .ios-sheet-backdrop { background: rgba(74, 34, 82, 0.42) !important; }",
      "body.lc-candy-mode .ios-sheet {",
      "  background: linear-gradient(180deg, #FFF5FA 0%, #F7EAF8 100%) !important;",
      "  border: 2.2px solid #FFFFFF !important;",
      "  color: #261735 !important;",
      "  box-shadow: 0 20px 50px rgba(126, 58, 118, 0.35) !important;",
      "}",
      "body.lc-candy-mode .sheet-title,",
      "body.lc-candy-mode .mng-btn-title,",
      "body.lc-candy-mode .pt-item-name,",
      "body.lc-candy-mode .stl-row strong { color: #261735 !important; }",
      "body.lc-candy-mode .sheet-sec-lbl,",
      "body.lc-candy-mode .sheet-field label,",
      "body.lc-candy-mode .mng-btn-sub,",
      "body.lc-candy-mode .pt-item-meta,",
      "body.lc-candy-mode .stl-row { color: #6B537B !important; }",
      "body.lc-candy-mode .sheet-close { background: #FFFFFF !important; border-color: #FBCFE8 !important; color: #9D174D !important; }",
      "body.lc-candy-mode .sheet-input,",
      "body.lc-candy-mode .sheet-select { background: #FFFFFF !important; border: 1.8px solid #E9D5FF !important; color: #261735 !important; }",
      "body.lc-candy-mode .mng-card-btn,",
      "body.lc-candy-mode .pt-item,",
      "body.lc-candy-mode .stl-card,",
      "body.lc-candy-mode .bk-tile,",
      "body.lc-candy-mode .snap-item,",
      "body.lc-candy-mode .ev-item {",
      "  background: rgba(255, 255, 255, 0.88) !important;",
      "  border: 1.8px solid #FFFFFF !important;",
      "  box-shadow: 0 5px 14px rgba(180, 114, 164, 0.16) !important;",
      "  color: #261735 !important;",
      "}",
      "body.lc-candy-mode .bk-tile-main,",
      "body.lc-candy-mode .snap-title,",
      "body.lc-candy-mode .ev-title { color: #261735 !important; }",
      "",
      "/* ===== KARTA STUDIA CANDY PNG (GITHUB 1–5) POD ⚙ ===== */",
      ".cps-card {",
      "  padding: 12px;",
      "  border-radius: 16px;",
      "  background: linear-gradient(180deg, rgba(38, 19, 44, 0.96) 0%, rgba(14, 11, 24, 0.99) 100%);",
      "  border: 1.35px solid rgba(244, 114, 182, 0.54);",
      "  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 10px 24px rgba(0, 0, 0, 0.52);",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 9px;",
      "  flex: 0 0 auto;",
      "}",
      ".cps-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }",
      ".cps-title-wrap { display: flex; align-items: center; gap: 6px; min-width: 0; }",
      ".cps-kicker { font-size: 10.8px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; color: #F9A8D4; white-space: nowrap; }",
      ".cps-dirty-pill {",
      "  display: none;",
      "  padding: 2px 7px;",
      "  border-radius: 999px;",
      "  background: rgba(245, 158, 11, 0.22);",
      "  border: 1px solid rgba(251, 191, 36, 0.56);",
      "  color: #FDE68A;",
      "  font-size: 9.6px;",
      "  font-weight: 800;",
      "}",
      ".cps-card.is-dirty .cps-dirty-pill { display: inline-block; }",
      ".cps-head-btns { display: flex; align-items: center; gap: 5px; flex: 0 0 auto; }",
      ".cps-mini-btn {",
      "  height: 28px;",
      "  padding: 0 8.5px;",
      "  border-radius: 8px;",
      "  border: 1px solid rgba(244, 114, 182, 0.45);",
      "  background: rgba(219, 39, 119, 0.22);",
      "  color: #FCE7F3;",
      "  font-size: 10.4px;",
      "  font-weight: 800;",
      "  cursor: pointer;",
      "  white-space: nowrap;",
      "}",
      ".cps-mini-btn:active { transform: scale(0.95); }",
      ".cps-mini-btn--test { border-color: rgba(56, 189, 248, 0.44); background: rgba(14, 116, 144, 0.24); color: #E0F2FE; }",
      ".cps-body.hidden { display: none !important; }",
      ".cps-body { display: flex; flex-direction: column; gap: 9px; }",
      ".cps-slots-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }",
      ".cps-slot-btn {",
      "  height: 38px;",
      "  padding: 0 6px;",
      "  border-radius: 10px;",
      "  border: 1.2px solid rgba(148, 163, 184, 0.22);",
      "  background: rgba(9, 11, 20, 0.88);",
      "  color: #CBD5E1;",
      "  font-size: 11.4px;",
      "  font-weight: 800;",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 5px;",
      "  cursor: pointer;",
      "  white-space: nowrap;",
      "}",
      ".cps-slot-btn.is-active {",
      "  border-color: #F472B6;",
      "  background: linear-gradient(180deg, rgba(236, 72, 153, 0.30) 0%, rgba(131, 24, 67, 0.38) 100%);",
      "  color: #FFFFFF;",
      "  box-shadow: 0 0 12px rgba(236, 72, 153, 0.24);",
      "}",
      ".cps-slot-dot { width: 10px; height: 10px; border-radius: 50%; border: 1.2px solid rgba(255, 255, 255, 0.55); flex: 0 0 10px; }",
      ".cps-row-box {",
      "  padding: 8px 10px;",
      "  border-radius: 11px;",
      "  background: rgba(8, 10, 18, 0.86);",
      "  border: 1px solid rgba(148, 163, 184, 0.16);",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 6px;",
      "}",
      ".cps-row-box--gold { border-color: rgba(251, 191, 36, 0.38); background: rgba(24, 18, 8, 0.82); }",
      ".cps-row-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }",
      ".cps-lbl { font-size: 11px; font-weight: 700; color: #E2E8F0; }",
      ".cps-val { font-size: 11.2px; font-weight: 800; color: #F9A8D4; font-variant-numeric: tabular-nums; }",
      ".cps-val--gold { color: #FDE047; }",
      ".cps-seg {",
      "  display: grid;",
      "  grid-auto-flow: column;",
      "  grid-auto-columns: 1fr;",
      "  gap: 4px;",
      "  padding: 3px;",
      "  border-radius: 9px;",
      "  background: #060810;",
      "  border: 1px solid rgba(148, 163, 184, 0.18);",
      "}",
      ".cps-seg button {",
      "  height: 29px;",
      "  border-radius: 7px;",
      "  border: 1px solid transparent;",
      "  background: transparent;",
      "  color: #94A3B8;",
      "  font-size: 10.2px;",
      "  font-weight: 800;",
      "  cursor: pointer;",
      "  white-space: nowrap;",
      "  padding: 0 4px;",
      "}",
      ".cps-seg button.is-on { background: rgba(236, 72, 153, 0.24); border-color: rgba(244, 114, 182, 0.58); color: #FFFFFF; }",
      ".cps-status-box {",
      "  padding: 8px 10px;",
      "  border-radius: 11px;",
      "  background: rgba(6, 8, 15, 0.92);",
      "  border: 1px solid rgba(148, 163, 184, 0.18);",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 7px;",
      "}",
      ".cps-status-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }",
      ".cps-status-txt { font-size: 10.6px; font-weight: 700; color: #CBD5E1; }",
      ".cps-list-toggle {",
      "  width: 100%;",
      "  height: 31px;",
      "  border-radius: 8px;",
      "  border: 1px solid rgba(244, 114, 182, 0.34);",
      "  background: rgba(236, 72, 153, 0.12);",
      "  color: #FBCFE8;",
      "  font-size: 10.6px;",
      "  font-weight: 800;",
      "  cursor: pointer;",
      "}",
      ".cps-files-panel.hidden { display: none !important; }",
      ".cps-files-panel { display: flex; flex-direction: column; gap: 7px; max-height: 250px; overflow-y: auto; -webkit-overflow-scrolling: touch; padding-top: 4px; }",
      ".cps-files-grp-lbl { font-size: 9.8px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #F9A8D4; margin-top: 2px; }",
      ".cps-pills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; }",
      ".cps-file-pill {",
      "  padding: 4px 6px;",
      "  border-radius: 7px;",
      "  border: 1px solid rgba(148, 163, 184, 0.18);",
      "  background: rgba(24, 32, 48, 0.55);",
      "  color: #CBD5E1;",
      "  text-align: left;",
      "  cursor: pointer;",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 1px;",
      "  min-width: 0;",
      "}",
      ".cps-file-pill:active { transform: scale(0.97); }",
      ".cps-file-pill.is-gh-ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(52, 211, 153, 0.48); color: #A7F3D0; }",
      ".cps-file-pill.is-loc-ok { background: rgba(56, 189, 248, 0.18); border-color: rgba(56, 189, 248, 0.50); color: #BAE6FD; }",
      ".cps-fp-fn { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 9.8px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".cps-fp-sub { font-size: 8.9px; font-weight: 600; opacity: 0.80; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".cps-actions { display: grid; grid-template-columns: auto 1fr; gap: 7px; }",
      ".cps-save-btn {",
      "  height: 39px;",
      "  padding: 0 13px;",
      "  border-radius: 10px;",
      "  border: 1.2px solid rgba(249, 168, 212, 0.82);",
      "  background: linear-gradient(180deg, #EC4899 0%, #DB2777 100%);",
      "  color: #FFFFFF;",
      "  font-size: 12.2px;",
      "  font-weight: 800;",
      "  cursor: pointer;",
      "  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.30), 0 5px 14px rgba(0, 0, 0, 0.36);",
      "}",
      ".cps-save-btn:active { transform: scale(0.97); }"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
  })();

  var SKIN_STORAGE_KEY = "lc_active_skin_mode_v2";
  var CANDY_SLOTS_KEY = "lc_candy_png_slots_v1";
  var CANDY_ACTIVE_SLOT_KEY = "lc_candy_png_active_slot_v1";
  var CANDY_IDB_NAME = "lc_candy_png_test_db_v1";
  var CANDY_IDB_STORE = "candy_pngs";

  var CANDY_WEBP_23 = {"Winner Time": "data:image/webp;base64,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", "Spin Win": "data:image/webp;base64,UklGRtweAABXRUJQVlA4WAoAAAAQAAAAkwAAkwAAQUxQSPYGAAABsEXbtmk92lxr7ft9Zdu2jd+246RsW/GXsm3brjfbtl1xKV8KZ2M+hOecvb//NSImAP+/irlOp9NxTvoOophN1T6CAt39Rx1+xBGHH73rPIDrExjmPWUSZznxgjVhfQDF6m+SsZppJCfvD5XSqW3wMX3iLJMnR8FKJlDXhRdZcbZj9e2anS4tlKjDjOtN8Wn2WHEIZnRWGnECoFs23n+3Gxg4hym9sft+62JGdQVRAzDfn/Z/9eMfSCbO1d6PXth1OwAwLYMBmHfoVZ8FkqyqwLkYq4ok/QcX9XOAWvbEBNh81Dsk6WNMnOspxook3zpsKwBOsqYAtrvqBzKEmFh7iiGQ0y7sJ4CTbKli/h2eTqSPbGz0JF8f1g1ophzw+/tJhsRGp+DJd3Z0sBypYoNLe+ljYvOjJ29aH6rZccCOvWRkS2PF6ZcKLC9iWP9WMiS2N5Cvbw/TjJhgyHRWia1OntMvAiwbBlxFBrY+kreti04mOtj+FfrEDCbP6dvBJAcd/KyXnpn07N0dKu1z+HkvPbOZyCth0jaH/05nZEZTxWtg0i6HwZGRea14DUza1MFvf4yRua14NVTa47D9tBSZ34rXdHWkLYbtv2Nkjn/iruhqiek63zEyy8l/vT2sFaK4l56ZTvzul2otENd1JT2z7fk6RJrn8A9WzLjnleakaYoVpviUMwb+E9Ywse5rGJj15L9dWbRZhoH0zHzgFVBpksoa03zKXQrhb9AmGc5nYPYj31hYpTkq630bUv4Y0h6w5ohdz8ACRr6yqEhTVDb2IZWAIR0mIk3BJQwsYuRrSzZFZb3vQioDQ9oT1hBczsBCRr61OKQJimWmplQKhvRfsSaY7pw8y8ELoE1QPMFQjpSmrQ+tT7HVpJjKQc89zeozO5qeBY3pJYPUJng2xZKkNHEjqU1k8/ExlYSeA+DqctidnkUN6WzRulQvSaEske9B6hK8x1iWFCesB61HsdnEmMpCz35w9TgMpWdp0h6wegzHpVCayJcg9Qg+ZCzPa/W9XKK3O3XN+1556MPf4Opw+FcKLA93rGsgfYkG1tW/TP36JP37JIP6JAfB+iA9fZLD6+pXpqFw9QwqU796DPv2SYaXace6Bv0YUnnSnrA6IHidsTw8qB7BvO+VJ6bPlofUs8CEAvHDBeqB4iyG8kxdvCaHAcmXJnAEFLUaDmVxPPeDq0dkqQ9TKkyYtq9oPQDeZSxL5GcLitRkcjxDYdJzS6E2/K8qjOcRUNQt83zAWJKYvvy5Sn32UCrMCwugPocd6UvieXBHUbvIylNSLEeM4zdCA2B2Mn05Ah+Bogn4rS+I/+k/Yk2A4hGGUsT02kKCRhp+430pPIeLNgOKRxnKEMPkFSANMfyNvgyex8PQVLEnGUoQ08RlTBpj+HXwJQjpEBiaa/IIQ/5iehoqDVKs+W1M2fP8ixqabBhOn7vAc83QaDH3MkPeYvhoZdFmQbH29JCy5rk3DE03HMMqZxVPcB00v4OTWOUrcfJS0BaoLf4JQ65i+GAzKNqoWOMjxkx5/g0O7TSs/qWPWfK8qOPQ1g6OY5Ujz1OhaK2YXUqfn4o9MGkPRHAdfcqM5wkwQZtV7CoyZsWzB07QbgXOmMyYj1jxZDhB20Wwwef0uYjk+XCC9ovDll/Txyx4fjJWRJBFxWrjyNC+6Dl+NShyqcDoT+ljywJ51vLoIJ/qsPZLZGhTCvx0LKDIqkP3EV8whLakQD69OUyRWQVWvZeMoQ0pkF9fMB8c8isO+OU9ZAxNS4Ecf9EWgCDLasD2D7GFn49bBVBBrs2AX9wdUpNS/KRnfUAVOTcFXmNsUODOgCoyL9b9BVODPEehC9l32DF6NurKeU2yZ7iFjUqMayF7inV/Smx0SEfAcufklFQ1K/KteVQyh/k/YWoWE38JzZthNwY23KfrF3CSK1VVc10P0jctsVrWOmZmKpkRc5jpeiGlptFXO2CWmhUFsNLGm2yy+Ua3J8/GR354+P923HnnPTddEiL5MCwx/LapbH/vbZsDkgvF2p+RjCmmmNqRQpyRnLDPYip5UKw1nj4ktj8lcg+I5EBksfEMzGQM43cQzYHhEHpmM/BBiGSgg1tTTtKjS2bB4QZmhJFDYBlQ3MfQ5zDcSp+TNDATd2clcPcsdHA5q3yE9MX60AyobEZGX1V+blZ+9quq8tWc+9kM3idydwhyaNhpMrM5bT9YHgB09zv+mBEn9Zxw/AnHnnLq6SecfOK4caeffPqpJ4099eTjek48/pTTTz/tlJ6eUSNHHTd2zOixI8eMHD185Oijjxx+9Mix484478Izz7noggsuv/qiSw9bU1WQSUWfVMw5Z25GM3NmztmMzsw5czajm+tmaqZmOqPkpLhWUDggwBcAALBUAJ0BKpQAlAA+SRyLQ6KhoRgMLigoBIS1Dbu9H18ADKUTRdPmN+l81St/3H8D/ldysVdeUXzh/zvvC+aX+59Sv6l/6vuBfqZ/vP8B/WOxv5hv2Z/cP3eP+J+wHun/vv+o9gv+q/5H//+uH7FfoFfuz6cH7r/Cn/ZP+j+43tK///NGPwa/VX5M+CH4v6u/W/8X+gfwX9k/azmpdRf7H0R/k32z/J/3/9xPZb/i+If4/+/f8T1C/xn+W/4j+tft5+aHKS2i9AX2q+s/5//A/vH/ivSR1bu+/+w9wD+c/13/Z/m16tH+U8afxL2A/59/Xf+N/lvyc+mL+h/7X+N/MD21/nH9//7P+X+Af+W/0b/Zf37/Mf+X/J//////d17Jv269kv9e1Pa7fGYQYOj5/SHAHKDMfJIjgjNr/aZEDY/9QRDr/C20zkXPCC/xTv6RDOr/1OVdzxxkJEL7n9BDKb24eiAOU2++g28Gh7UtMmxcPcoHT7uns6K3qM204xGxmE39DH9E64n3aKCYNRgyFaokVAqDuvnlIP7we20S6QEl1uza+20UG+Y8slZqWcsaz3l6HQLM6q634p6+lqeC9f4jHH04JjDaDTsxP8HUlrNKH5Rvy1dzgCEHf9dFIBGsRimk+qR/oIQ7IAqWkWD6PnLxWSPS9ozwCW1KX2gmT+zIk+SgEs6fCAvIK2wtyOQPgvczUl8ad6HYkn97KpccmC91W+3nWrKZcG5LhltGiyWgR73tq1Ici1WQ13BOZAY7q1IfbgJA3Kr39Ob8H5BP2IqjirTmdxqm7n7hu+8PZLvpYjS8jyXm9AwUax05XYn/zGGR+OrlJBeX1YYs51ibi0h3rbKB4atGmznSuqjl67063jwx64hA9JRk8pQpYMZ/slNT0I1VHf1v88CpcsAAAP7sQccPw6U0i5KW0e1uLDxcfAfXdvvu/NYudsZ4FTkjIg6/mv1UaJHteTbsJhDNgq+WRMuIPADU4Lgw6tEvJhG+XrCMOzDnyYjCxkTQEg//rw7jiyB93RLi/Od/PYGtx1tBfZO10U2jGETn85hltblxWU+9QpT0xoNSC6NwKWKZ3alEg8clo0hfNd2sMeQdheA+TjxQ0a5aoep3kdIpUA38VLKr8qfF/WeyhohEDU+X6RANc3SoofwXTO3eGliV6jSsL8bPfxR/Zz00fXxIPze37ULNwbMOf5h92+wYRYZRMuce14l/OuKGK/lGxRnB31Nsto7HEHMmKRiuEqv0A0Xn3CnpYb6iaa20LfKPe+Tz0h3xx70fRWaEIkoBDxAaa8AO2i5wcC9ZXpb4li2qa7RKVAdbRSHC0pp3NP1B6WwlQzMJHkGxyF9YGYwwvqr0itpmh8yQMsjKnp04/VemhHHwyYINE3OlW2dO1ZNfE1nyz8SrD9fnsEggHZ+udeUmjuYrl5qVgEnCj7PWMQPzGgAQzJGrWAD9zY8hLWLK3B9g3jL2jEcrXt3E0y+0M9m0sWRybvh/xnDfKDZYkGkWfj9WCAOrF2rLDnPoApPIj5GWJM7a2jtlupZWHBD92iw3/IVL3zdY2VZjsvE/zx5zJVEaBohXBZ99BGi3vWgLer2+byxkbrlooyrsOyz/zeu+7oQYhWSFw2LlQdEEdscD1wd504X09XohMssvQ155hYZUnmZz2PRQ28YNBA2hKQ5qiwiFTSEl3oBBMldOgQObuuVPqX2veW3146HsxeSqOGJOKP3rh7mEIpejsTYFYRS0VQu8UvE/vqXKt57Re9ShF+JrWH9iZJ+ncDsgugJtlRvK1uRT+n8qrWjFHtE/FkcnAAO6gTdHPM/X/CA+v3MZcE249gkf+0EeZbj84i/adRrEz7GitIYG1uqhfMoEtKNZd3rv7Wglm3Ys9/nynLr2FqqWtexvo30+2ARh7rAIn/hSnnLAe65bMAjHvw1S7QQgyfZSeUv+1NGxip7DahIC2hRmyJHTUEFUde0Xd79D+qy7n8XHbng7ovIZqutrYNqSujqRiM6ieeOaA0PQ/1RfsiXUbhMBXigv+nfPfGRNXS89A0SphbuEgDFcrQIK8FLS9qQdpawnEEf5McMf0oJuwtM4DmBEIn+IBZSBrM1OiW+7bBJQYaF2OGnNaGopivFTyOnXaoxOSYKwPfbj14CCDq4PSsSaWUqN6hBJRaRFGZpOoKCJQwxqzLCExVeugVQ6doQKzrgeRO3i4x+1xVbhHY7tIiCXTto0ixuzLguia2PFWWfw/BtVS6ummeIbezoXeXE/JvwbfmhwO7d+CeKVx0BUqbcEeHNBvbbczOZHIbWIxQvcSv9+15Tcgo6T4F/yoPAGryfcZGbxDzDV0sglck5CI9z6tYRWC+Y7LXT+nzO4wgka+FMFBDdcR+O8bAtVuakltGl0zfsEbMvUOI1iURrIuyCW14HU98WLxo3K+Dkcs09JirJ9VAwPnL+noW2XQ5NZIPkZ9hxcnBKsdx3y8FHqFzx0dzFFtH0ZPyEXCeCMGsAneooV0ya7ZZBvEUz7NwsnA77u1+HJ1o6HDfJNxiiQ6faHJyCrGA8Mvvrb0v2m2hXReBVKXeXZqTuOFGqdRCuEVa7NeVCeeAR953PIiASU0ECMO9mtD+7Dk3USKbGkDbUai8lIlUEQcnszYMnXwz+svsYuSsvgOL/YDX6HYNs2R6KcacEJrvrixYYbQEPdLnK+0J53gml86+Nw75lZdzmrtRiYh1HXSg8JvYKsrYmFiBp1YfWMVZBkQu4aFFy7wrAPw/wEt9nU8ARFIpqodwt6XtqmqYBw2fuqqDIDE9fYEV9ITpOCw268zpxWjiTLO7V7TMkd4S2bCJNXYtjFDjrpJ5J7ZC/ML+TFBF+AC1r8JE0BU42tbGQ3M9M4xxUN6xK/3OEwIf1lct35L+dPGwSipu6ji4MJcjuvoGHCHvEqQMdVGndzDoSX0F2n1r+LFoHLnXn0juMhgIp6CQ9RE9F9u3tUEwHCtqqaTrdBQxUhTSo6VPyy6zx3wkx28RiXhL4ipyuiEoF8Nci9eRAnRqkEl+TnNalJpZwlpNWUb71vnlCvFDYlu76gvMtrWLYBc12nhRfV+zYBlntfZyZRrws/n+OfNehiKjMJ0Qyth9T2aDqxZUIcHiSSCs97WTb4bz6nuyL33FD+Oq7U9U98U4J0x6Ok2o5yGr2qqyfoL+fLPkdtPv9khzW2pPON9zYoCt3kuX0WDXym5+z9Bfw461sgqEnvKL8IkaQKgdQ+bb/yFBV6ByV+SDnFh80RXnMzCImsG/SvdaAvfofMD1/YPJd3K0kHgL07MP5H5hx/N/EqZN6N9t3/fhintg+ZJPa1syIWO2iuE+SVsDhhfnyWSqUHnYIckdndz80mcmr7e4QmG413oNHP1FECoPW1tMPi7CuE9hN/QeoOgW9JO/+zLAJ+rOzQbwZTdZrVgbTna1zePbKvVEbzOapn8j5pC8LFgh5n5fdi7+QLMW8J8h7zkEsWj5jbA5WzLbDvKwnDY5kvzUygRxX3kN1pOz9R1MkbSefislZZV2CO9vypXgLhu1B4oArGp0ykkKB1XI13kUK4DOKIEsh0/TyFbDpylGpuynJUrfBzdKgbOUn5ceJrBgqu10fgUbjW5P51jqmqaUp9KofPh2tUmwfw/MIxkcJMOnFrsQMU8fVV+oUjlwqy3g7gigi+x776YVHP8YHCAACB/Usb1Vq6CHFB4F3M+qIgsE/vs8DkiraNRjOG7gsSWr6n2vNk33jXtouD8nbkyuTtuahRHSiVFuYEr7D8GnfS63ZNbu6B3NrKKN0dJPuJ2QGraiiYgy8kLpMzEkex3urP+NFQcONJ8y5uzEg/Mh2HbnVS17y8d027RbpP36p4HbK+/Nljj4QFtQiCj+PF9Q1pS2nGaMpquiRmm9is0QeJGj0k/mqbJlocebX8/abHCcyOB2bb7KjmIu+aHT9/N2DA99lp0dZdPxuEr0S06fvg2tQm2HdLSSfqicreyvdW5IirzB45Yd7IX8ADMcQ3BZnl7NWwmvT+Mcs9v31rncEEOgUIoifrta68tQZenmQP0HIS0cvLY0D57e6VPi6EoT3s1Chb8BxNya+oWPG78LoSF+3U1gj2NrHaokd/Ns5jeiHbdmZ+kTDKH9aVg26VQG1o3GU/7WCAC69GvbLRyADaJ/w/FzC+Y0Kiv0LSs4sTlR9gQnwjbSqzxMq5PFFv2RZSTWCqWiXsWxhtpYqShCDNvz4QaCHLQ7ddtiQSb9o/sIlRZv/YNuhdBs3RjKdpyQocmyScoHk16BXSxqwTgdxB2G403Zd5iBePlnVqAKpfnvFo1H/faiL2AMvXLv1zZlvNCGZcyKkwJHIvXueAhhgj+STgQ5tHyJWIvuMkeY60WyfvbUnIsfn0llyh+8ulNYq2OlR0R09cLtjGsGwuFTyw/oYOQcJByyMdpU/7yG6jSiOhQF51MJaqLPK5bVpC6ka5v6j9vZJmhjT5j5LY574GgHHd/8Iu7wiQVzAPtKYRDnZAtNd6DTD/v+NJBZ/Z17+HwFiW3TFKCyCdk6MiGMgrpk55NK/ZRfx0qB4/j8Zb9Ll5jibL/hkcrO+N9gOffyZZhJBdnoqg/sj2Y6hCX7ANu4gJ9vg4m+8jWXbGjUZAbyPUH45EVPwRXdahrNKHG8w3ORYWJxTeuF3lisyHhHYoaJD7GwaGd4aF9s1wep0xxVwkKjVO1vf5QgLti942yo7ZWgv8aP+yt+2nlMtdtIPDXUnqcl3ULgv59SvBAqeUrEo8PunnRZFWOu0VVZHclFwHUhsSsxB6OdnysaDdmD3bYtnW01r2Vkhq7Ztz4jcv/bsHaukkZwi5uk4GYrjN2i5n4kKelSpmk2w2Akhw4abO3ZNrC+nyXsAzteWl+IKLUsOHvWJUhQhbunUzxncjwyE4gWd/n2QHjDhv7PQNiXDoBs/WY0ZFVXMSqpV+S7WStvKm94XwtkwpJ8kxA1tkBtWh108z8IgCjEBzuJjm8dVVyTB5IeqHMw8ebxdQNRcXK9ugu7pgKdqkZpIPPMcKV0DuxVf2nJifmDCsMBsyGO8sv9nDc9FxXAVTg4VjwJsyP1seqbuDFDbEpquV6JQWr8+wX/N5M3bFUXMi1xAC9fi6k9Apse3zEn0UJp5DQ3jYk49DQuadDXFuxPIDcwBMEFengKLWBHTA/XIGFTqFcG3uU39OiwpQMO93h+ZQQmCdc1aV3f9C1NKrBUVG/PIPSTZmsn5hv51GqC+LwzqfvZRm68fEme5MD5ft7e/GT23dCyuusTTFFJbLMYg45gXhNHFgJ+SPUn17LxExhJSIfW9JVRUfot1HA1LG1D51ylVOM1NY4W0V3R2Rciolfi5EnQ34R3XdqvCyh8+f8G3Uehd5JUIMI1A1hUdsLlbRtts9I9actST7VrXP4UDwbCGnFB0tPnpEl9YeTK1pUmZxWYu9MUhVT5+9AA/Ys5ea3rAc5WJ0gWCxscZ9hXaru27F8S6QfOtMYnPJzVoRA+az+rGXwnWqAGt79xKeOR+sMaVD4je6DkSBLaqG+Lh5AQCIZ4/z7o6CSOkPsPZVMxk75sDfLqvE5wXrFJgfIRCFthzSfQeTEjEgjPrM/LHg0uDeS3ukyU1Tg1UezW//0FcMAq2Zg1de5IPHpe5iuQC+lmUmjARY8mSI51rSy5HYvCqxWiCCOVZ0m7f0iT5I5l5mWgelgAJ/mne7tAXhytYHGQJSeqsvXi012yEBXFbEz0CV97DGOuxLQeMnAAWcvtq8gqAxUiVvraa0X82xm8/m2yCKXY72eEX6DnryV4Wf2a2kywkAu/uF+3hkATmkJy0TZaOwo8s7L4hY3bLQtGaH3gVhZUnCtQXUm1BDXdYtcSdzDljqT+ipTO6FTvikyp3nlLZeAPnaNYfCYtxdil9tMtTeBGNUa7DNJSuMqmsvsEyGs+YnFpObQioVQW5XuWuJqpy1WJmLLL0k7/6KUUDZYuYyFYrcnx8pOOupTVv4jrrxMxCbEZbfhACFk3CcEZY2w6ETF4xjUB4jy6mQ/0MUPazbwVyLXG14iZPslZQmg2jBtoYSnYkKjhIN+1EO5cAa0+i6CtoyUcVuGbTdFeKwU9DV9GHjiDsrHpivbrBBze5S/qUyscznyvw3qjbcKRdYazW7gnT7GqjBLS6tNTQNELa+E8S9NV3tnto4t2RqpnGumwTIgF2M9dRnwT9HgQr/AYppxBsB/S6ThVbehHNOVOHA3jZnOOCOZQkE9n/r0UuGAQvmlQO9YKvUqoqL2lepkMgIgw1ee0HCHtXg0mMvPLP5Rw2RDFiYf9CXS81Hr09zncpH8RK7M61xagcXOOFUCzu7GBtqt6ZZkRGtAs+r21S9FKdbthTh6Cp0LQZiJZHtQV2UYbBmc9Mm0J/3DYrXBadRH4EqH3mFmaDVd+gEMsEFG1XoduzCCihVZI2fQDOT7ktuYY/YFlpXh/4FSQhDX+Zs184HcE343F1aUo6XF0JPFL/GeYkGbBv+1elOtxnschKEpqzbuivikC2aypQDzYY/v6JEmtl6Ol9u46TE3yK3eI/NlPzs6DovSSAqnS4KpsCrAY65rKDg1Bn/gUVA73RW7Wk6eUQf2/rEU2bYQnw1WMrYIr/c1K+ytCDORoup2gOJqk8t0CDC9l6V+1awUoAB07kVPaeBtXIwv2CzcYXgmnQ10KNSEZh+pVlC3pNHF7GAxs9Y9eeUar1m7g8CWmBHruAlqb7iCEe1qMeBzSv/FrpO56CJnTXewEowRYWR9hbAy+4U0ShBETXpTKL01dwuTUSMJcapE0llsGyS4tOjT0ahtL79wcpt0HjRpvUTV0AJw9/Ch3OnbXEyacdcgkaG2LLYS/o1PcwuzKcXV+i6QSn7WB0oYLBfC1vmE51Ij/MMW3H6mg5tHI7WA1blX+JU8Ukb6nq9mrGqTm30f6aPsbPH6eF1dT5EhmYsQ+qFEM4hbw7ZM1arwoYI0favWwi+MgdCYXWy+3nfbu+ZaxtFzrwNDuVRoZ5NRuAAfA+IOINyiucdW+zqsU62un2HBiDlE8JznCvedi200X6/u5pOj3fWQs+/J5ogV0l10W3jG7sCs0XFj4YCvCHPyv4cLSVaY0nuUeLVmP/V1hLSp/w9gsrTuxlWQMbIcDD0ZDtxq1YEejbIbKrEUaMF4aBDfWGmmJWyhjyn8/e/AJH7JVu8G/gPP3tNDLehlAX8tTCti/jOn7bQGbaT9GcFiU3Ui86eImab3aXmbpmdzDg4+KHHWigQ3MlA6kbmUI+fxVRnA3j3Mmc7hT/+RBFSyJ5myAN5y/BByO0ATWYcnxsi4OxBKgz+H2fxQkgtnIH8YoDYSrhn/vbpZEzapdD2O3JiTyJ5DArZmAtwBkPExSoFSGoYJ/CJ4MjXiDCzEXWZJL4oQAC7hGUYOVhDCwHOF91QOWGwlfNrpbL8bq2ZWdptK4SCfhuXj1QMjSCTakbLlluSgpV61I3jKQLoNZ8NILAfmxlAwJPKQyPv438ohU4kccwAr0hHOAgJ7z2Td9t/KydsxQBeAQJYpd7owe796xuQnvfzbZeinG1jjII81l/5yDcoiP08fVeebu3vPklVtTdfL199jOrvzFGsGfHXkcBlTjWg2Hgs/ngfQo3RnSDFLNscWmG6lCUHAR25x09z1X4Fd9OeOIjp0MOQKHQw5DZkEUH+GysMHI9iM4wwrmTn3Deh7d98FtXZHVDd+eQJEUV01OAa5LLiMTvuaOaUhEN3/Ya90ONuV286Qqdb/mGCNpfzmkq2Z3dNDoGUao3vzFQTOt6TXIjY6NgwsIT7BmLl02IEx4Ve6ZvBD4XpnU7ZjHiPNnrKWywHPKuld3hk2Sy7W4Ktq4Rp/KdMwwjp30FKng8HAGJ5kEzpa91r73+E5nJOcu6uIZeh97ol2U/44DqYZTroyZa/KXrD7D13FqlrRTZ3NGOkAOmIcDlfGaGHODm8asLwAHEI9o/8BYx0FrPSmbK3Ta/+tADqzI2AHODV+zbUx3kc8RVSPb3cG/QQzCAxXN2ItX6hCosF9qxHZA5IgiXcdk6614INF5g22tpiFFA4dtHtzz4juh0YoO6BmUYOhjStTlPl9nzPKPvABVRT4AAA", "Lucky Star": "data:image/webp;base64,UklGRnQYAABXRUJQVlA4WAoAAAAQAAAAkwAAkwAAQUxQSGYHAAABoEVtmyFJ+iL+yDHWtm1b47Vt27Zt27Zt27btQWVE/N9F9XRXRWXk7mVETAD+d3fOuXphRSwAGBFbF4wDgFU333wNAHCmFggw+zovv06Sb74wZHZAaoCguGg0yViWkeToiwpI9gqs8Tg1xECSIQbl4+ugyFyBbUmv7KZ6clsUWRNsSx/Yw+C5LSRjBdalV/ZYPddFkS2Dvu/GwBaG+E5fmEwZN/ghBrY08KHBzuTJYSs22OIGt4TLkjWDfgraKg1/zWJsjgTXMLDlgTcblyFr5qdq6xg5D2x2jODJGNiO8N0kYnMj2J+BbQ08CJIZK5N/F2N7Yvh2Mmfz4nAAS7bZ8zxIVgwG/hm1XSzLIZCciLlbA9se+LS4jFisSGWCkSvB5qPo82T0KfjwJHplQ7ACA5MMPB6SCWPdm6nE8OsMxuZBsB89E/U8FZIFg0n/UU1F45jJrM1BYU/Xksn6eB6KDFg71WhlwnHs6pDqcziTPqXAN/qLqTqRGX4JMSWWXM+4ysMZDEw66nuwFSd2QQ2aFn3YBVJt1nyokYkrf5wBpsocNmRg8p7XuF4VJr36vx47gKExM1w1maJwwHoM7MDIhwbDFc5UijiHLqdfY5zXTqDnnjOgS+ekAkTECgBb9Dn8xHPYuZG85MQj+hQGgFgR2zHG2MKhebnNt/n4l59JUrVTuv75l3c322IRNBeFNSY5WxRoXmjx9V99JbLZl54d7UvP5rGvvLTS4rOjWQqbjjgDAIMmX/m669hl6aMqK1A1liWbR19z3VKTT4Fm59pnrDgAmOeQQz8NJDWEEJSVqiGEQJKhcdIhywCAEWva4gBg8bUf+PpvNnvPqlbv2dz4+u3N1wYA1zoHDJz32icbJFmWkdXvSza/dOMCgwHXGjEYsNebJOljVGZSY/Se5Pt7DQBsCwTY5UsyhqDMbQiR/GoXA+mRwwJXkyEy0zGQn41E0QOHUSVLZca1ZGMUim4JhpXRM/NBy2GQblisSI3MflQONzIeU8jT9KyBMZYzinQlOI2etdDzInRl7Gy/xVgP1P8zK2yTw8YsWRM9z3fSZIqXNdYF5T/o2vxDrQsMo9eDAIL1GrE+lDwbBVDgTJasEcd3dXy9OLGrE2rJafXi+CaDOf9UrRFnNwEYw9qg8a/5YQFYd7WG2sBf0GWBdVjWBc+TrDQZO8nXjPVA/bgh6AKC7aKvByE+BkGXRvAIfS3wXNqMB9ZO/0vUGhB4fCEYv2A3lvkL/BQw3YDDWfS5i/x9PivorpXJf2HMm5Z/LAqL7lss8kfQrDV4EXqhpw4L0ecs8taiQM8LXMFGvry/xVrTAuNwE8tcBf5iYdFKI+YGhjxpjFuLRWuNmCfU50jJ7WHRaoehjDE/6seujgKtF6wTYsxOyX1QoJ0Oa8WomSn50mBn2oICa2jQrHi+NQks2twLW7PMSeArk8Oi3cb1epU+H4Ev9oVF+62d6AX6XMTw00QQpGgx+AX6PKjnTnBIUzDgZfocaOAecEjVot/zDNWnnnvBIV3B5D+HWHVacm8USNlhS4aqC9wTvZC2wx4M1Ra4Bwqk7nA4Q5UFXgOH9GQFUius5JbSAYIdWbLSdkAHOOzw3yvyMTGdsHW1KUf3g0nOuEcYq+2PDjAYMI5abX/274jfK6/oBPtntTGWIyGpCYY3YrWVPBdFagUuYsmKO6MTTq++MzvAnFF9p6fncF7VKb+Zwti0LKb5TbXaqJwDyc1BZdXp7OnNrtXH6dObkZUXuSkkLcHpDFXn+QRcWg5P0Vffg+k9mIOHTXIP5OA+JCb2CYaqi/xuJmNTEizjIyvfczW4lBxWpc+AjkhtRBY4MrVRtWR4HlZLbe0cBN4Dm5LFs4zVF/k1TEoGX+Xhk9Q+SU9VO+DT1D5NzpP09UI9Ofa7kowxsY9T+zylGMhwzgJuiSs8GWJS36Ul2J0+lRjIxuXToXmaw98hS00m6NWwKTkMSSUo+fq2cwNiYS0wcJN3yRgT8RyCIq2hjSRCJF/ZAIAzaDYOwFafkTGkEOMXM8GmBLFPx9AujZ58ckOBiMX4jQC9d32H9EHb5vVBOKSFDRnb5Ek+OcoBDj11wMBtnifp2xW5rLFpGSuvMbRBPcnXRwEQtNIBGHpnJH1bSj5cOCRuscK/XlsVAzn6khGAEYPWGgGw4uljyRBbFrWxLCQ1OBzNcdoKVU/+ftqUgBW00YgFpr0wkj62JuqYVSBI3sjAx6nas0DyuxOnB6yg3SLA7Je/R2psgY9jh6BABxr0e8jTa7eiV/LLQ6cFnEGKpgD6rfM6yRC6p55hZRToSGOw0h9kiEFJjSEGknesZgExSNUKgI2eLckQQlCSMcRA3r0CCnSoMZj0hO9JsiyVJD+6dhkA1iJl4wyKKU95kc1lWZLkFycAgs61wNQ7vfLKGJJvv3Lz4pMCEKTvAPRZfLdXXxxH8qNXHlp8MhiLTjYOABbafPMRaC6sQSca49C86OabbdYXABw63YoVNIuIQecaEStoFisWlSjOCapQnHMG/ysDVlA4IOgQAACQRwCdASqUAJQAPkkgjUUioiEhJ7VbQFAJCUiO5CsD1wZ+W83Kyv5ryE9z0ZjvEnR/pn2Bv136avmm/aT9oveP9JH9h9QD+sf8PrQv3A9lX9nfTj9kH+u/839zvgL/YD/9dYBwyf9s+lXzF/zP45+fPkh9We5ecr/A/5n+tekHh76rPUC/Gf6D/j+B/s/6B3sx9P/2/9p8cfWS8Jf7f0Sf+T62f2DxjvIf9L7gH83/o/+t+5H4qf9//QeeX80/wH/H/z3wC/yj+mf7f/AflN84fss/a72Qf1X+/NptlOvoMYZnKx2HrLSp6HyB9FBDypu7xhGaKSdF7YJ67pPkSkLalVWsNCrXSJfsB691Bn8+qXJzq0oVMJUdgB6cEAU9VYTetOLaKkdyNvRzkYaYKWfGW/PkK1UuxW2nn5Fotz/vvlF7j/liucdAIClOl9GsEbyTXOP60saREEif0MBOSKQap6In3tqz3MKVjM5fGmbuPVXkE38y/swJD+Wv/JoQzzihbiFCRmfbxUcORFRPnYJVaCe59d49grEfdO4FDMKz+u1iQsVVnr9Ran5ryDrvTAYAfIMQ0elb+RMZaUNkmaFNjszutBhAeX6FsvhefquMCa8HK9RkAY8/Lw/WOMhS6lmZslzcKgc0WTUCpMwc5a8nyzxUhYDbFb/gF36hZd+kjIYL4/G77bye+w7Jth4geUnmTZgu04qWByf8lmdZWYj7Zb/6cwD9aX68iDdpbY0Yu35m6KT/Gs/sNOvXj8wq36kvk0dSAAD+/tAdNW6p+JmxfR/rlMPmIYjoiq//T4wR64gUNwVxkXg1rPbh7b9TPLuEoJGCl+0fhgXQh5UaKOrCQ36TICf1lLHIRWujT0LyNVLMX7MwrQBPhjl3aHpltVwVwP/d30x2J5r//oeN3dFtnc0Ck1tGPHz8eV/fOcKVQscaZa02PLK09w8IVPgDjjbPZFpOPLPYGnpIsmFYt1mEAX9wuuoBWHXrHOdqUtypCe4arrRWK22vhUygynAcGNd6/T9uSsXMBCH4MxPVE8uTN8WJwhrKW35rXpj8hRe79RHQ7mTohW53/YuflTgQWdXyRoqCb6s/m07NmvF9lcNzff6AztXAATrCfIxrmLATrOWQhjHHP3I31QI5zJv+xwZoBBiKv18NITl5IaPIrtSMV9MWQj7i8y8EWVa3yC/gyv0Q9o9od1kn9NWPgdi0I/cKy+TetJ+21XG/piYH2G51QqORCnboACNUyKTGYg6BWeN5/zzIbjDUu1CBk75wsiL20sHThi4yrUeFO5rWUTMouV4kzdKyQEw7OcFD5BBe6aNxp9zhay7KQolo61cwuoLj9OsKprXnCpT1lWPafg2d+Fzb7kbutMTq814KY3+/cBWnasXBL9ZUoWPucOz4HQsBnUN+LdeElzF00VqEOukXOZ39zBzprFcClw9dRzGNpy+JLW8krSU7BiZlhFFolfDA/NpCCyaATObMCo8leNFrdBG5HSJjnuMric2f4rwJ7+6N2a083UenN0oyuUvyMG5hiTPNbbMX53hx8CbjbKz/yovBnnPYSfw+Xf3sH85HHGDzfelywXwRnIoN/PXi11/S8nI6a5AtNbq19GH6i2s5DAy10RuXplMwO2PBq1iQojzQLKmYBPrEUoE0Ef9o8Zf8NPeDT6Vb3E0+jX5DETqdPlIaEE5a6Ln/vRdf6hk4l7Xn2es2AD3A2Clhn6xm8LxPavGIjTYtmwmIfTZD7ILzI85FSnFG//C5EOQubG/SnsszcApmi+fDLtit1V8ufW9QMrDQKDkDkmk0xPs3ra8O227pcas7sZpqKTaT05u6hRxYxRmA1PAcWIMtJdZGNagYw9dqPdKK/m6eWBj67Bg9h6/NPYPonYBcA1hu7HePhapAN+gI8teWm9hXDs5qINX4Fc7KGRXKqNCculk3s4vdhP4Cbs0dLoFGQxY/LFZ/Y1lh7r3L10NV86jweFpksz5OBszIjHv4DtLEHHywvB4K6filnKXLBCTy/mz3MuHDnJv6ZqW0PmanRGIf2et6GOcVxBxbx2PtBcqnrOtUficOcdC/BtSGgciWR3xuQZ/Wh5sN4TnPb2mQCerX2WMzAvAjze9c++GM/mDfnplMzKEU27ZDU6oCegsOIrbM4UZr+Z2ZiTLehj3Sa9hPXIZ2NCAVLc0ThBrtNC/Jype5n2eBJ0gyoICDjiocvIR1J4Lw/9BeFbfug8ujbU7txg6rIqJ4aLL+eIvZsR3MUsqgQTzVqO5dT2ou0ZbCPf6IVEBz8ezNJsdctXvdyHVHAo/MXnBY6+qhzvVe5rhKIIbDdZ35xxOM6eIsJb8Rbl4wIxMgQVYr9oQEUnO4VVW1eLR0p+6WDL8dUsMPQWcKWUB3lRKV4iI5xxH6iC6FDl+Qw8Z+n86fo/5KPX/9pU5mtEgC1PTiTFveWQrjyoElmjZVTW9fd9Xat9yZ3/xtvi1/zY1sVInTHUVs8rF6gaQCIpn+P9GzHarTUB00HAJBoJ+lKf0dmj5M2rleMxs79liCzCmr4od13zG4Rg5E+xWd++MdAFKFHwIqQLPglsnIQXZP19B1M+EO31WAwUIi7gBd5pXrpFEsh0cTGhamuzPUQoVwPm6J1FoQStTXZBiVINr1mnemUht71FHMEGLFuXfFHWqiw+hQxfV7ZBThYT76ZjVmnfIHxgpqm3dxPAK7wGJEJCYu3okYV6kAzKyVFUC1sjzy9u5au+yoaZGQzH8xOLF+nd+SiHIhKUK6xLrF+eEEXWWmN9+n75uIIF45zogFjxOfUn7xzj4uUmNxC3C+1EBxEdL+/YF94jc58u9N44ZbVok39sYAZRc/VxtL74redohwbeGAZMOORViFSToaAXCZqsa6R15o0L11Vucn/sKMYsM7LOSQt5AmnpjFO2HhguH2nlfw68qb1lp3xXtdRgiEbcIqTrbSNmqz5R43qPT0qWg8XB6QGMCY0oSpmXNz6T+RWvvAYukpskH5L0L0ScFTTYdxCIXXKQ1Ries5zU+ZQDVzYkORV+hGVskzbhQsRVqK64P4OmpV7mXv1rTTfkSSlTwYSW20Kp7iFCxlDURXOMi50vDnnV1P2XxAwvSY58ITmKNANWxoNySug2S1wZaRG9vqMakPDlL/WeMnV+j1LiFJ9dEQdkXfVOEjDbG13j540NJ1ZXlYAfdB4ZAzmo5dK4Dyp310ciA2OwcapUVqDUpMZHhf2Vij4ml//vTTYTFSQNhJ1TSrzV0VhN9GzIUtJ58Mzj+vsq4jVFhlg8H/+8s1EQ3FREBXokr+ipHAr4cNSFsW+EAPYI7B0/W4xykMRuOv2VEkJYitx/d9qQzCJsXxnZAiJ84IErp/GBGBQnXN3Zehnvr1V66fwoDVfuhv/MVRUeAO+aqiP3xRcoxk2pLBYRzdmpw0oLlNvGJSV8rC6TkYbihPX0PGaDFBKwZAZhK7FKmyhuPYli8Zr0LV/1eKltTuXuGjY4emu73hk00BxHW+1/gFhFaXp7uX8oqB1SokpgXfmeFEdv572+nROmgFVGBcY1h6jNrqEu44h9LVxzlteUDxH7q6AhVVXhiR+WESUx1tTJfLDDwxT/tXfcqk3cmlYz0x2ujVAm48vdDeEOpmC12gGzGi1mDdvVq+EtvZrmiF+qFtObcNrNBFmcM09ZxU/5hbzQvWngVODVjwD5uYfPfQF15CJlFVZBX9mVbUQNI/bLPsDNTLu/43Kt6WlXhMzyGdPfQ/kzomQu8i56oWi96GI66CrZ9yKIxI9WxJigPviaobyPWSowr8bQAD8fgRq4F2KdRT4U6trEzpgkUE/EZhWD3ebu/0efNnnGDImq8Jmn/rbMB/t+ZSbT7fmE02rN4JLI/mjQFGQCx/9O+pDzcjp3GHYOF6V4cPgYfwzyHiNDMvjA8P/X2j1h53g6sfBTWTleXambX5dhHP5d4SuZwluQG6F0iXUel7Y+yc2ZLrL2k93zHjAmnP5zrAywd8qfIFiypTaLsigxmOP5XV5vlXRR21XDWSkY7pBohYCSjzQBtsVo487yuDXOqfLiWkGSF8xn0PIv4hRhwi5XjRIVsEjI3+tjdd+RUGf9S9lY6oQ06k7h3JwKYGYdpONSYAcAk7kJPWqR8NTcbUbriJNSWMsXnd3R8Qcm3p8eSArjD4M9RmPksz6RKFK/sBX4ZOl73qM12UaDo6uq78ZfP90Teaz/5rFvDGIHEUTVE26+BBrGc9lyDuUqSppn8jaAI2HTTVStgDcXwlL52hxjiTivpfqmMkTp1mGpFay0sfmfekk/xKwFs6uZzudE+Lz24Jgfmj9E2aWYsXJVBXX970FHXGJFpij8js7b7yZ56Hj0nLHz2YvDeSvMQqN5HVVCeZX7Ve7OjadzGjFF0/YSnUI5Yj+w16w49UDEQ+5RZb6lNJ/1SHIqZbk5hGJV2R/qOSMIxznCB9jatIJwD6Qdoh3BXLE6TdaeQiPVE7qY3qvxIxnwMcuSKb+usLDSf6cY2Q0lVJh5te7jnZH5CagfMJI4TwW63TJjdeH7m4AAYBI4nxGeHbIHIycNhrtH/RHO4GbDfnjkhgKm1FreTfZBC4r5S1Q1+/NTo53EHnKxWVr/EEmE3I7DvZQz7A/oVcSpxtbKpUaABQCFuBkbLjOCldWvjDOTuUY5RSAfxYEeRk1rcJ6P7QAIDOju+8JpmVGd6g/cJo3b97wVACQIGUz8+BJd+dBjO09/BT1cFK0K/pIRZ6dxE/FXLKBX3UcpSynvT3YDHYm+DhOBFyt4Ckc2dPEkIGBF8aMSsiumZAKuFIjGaNUdZbJjKqOz5Gg/zfyG96lSgzusBa4HIHmq02WrJrtvORspyk1/E/nAMmLLN7uAz4IpQR203amy/xRCSAwL8aQM90ND6upA4GlObauPJSNV7vH9bpYdIq9f0Hm+8tQ2ti0XSZFkFcGq7WIRbU1O3zJAZ57fCqVkcKxioWbe0o5jFLw/9kdaBS5YXHFMGafTNCdULipEE2oWvtgeN5D3txV2MKwOe5N+RU5L5Kcv10yWL2k8HYE9jIj/rTBXr8OIDkF7i/SbQR1ybKgX2cnnPszkuWeLNBZtEAzq8Y4rtq/iXbdCNpBzHtAkK9/FaCJAoglxc1iMm2DkZ4rhzsFHd4C9Bm+sQiIul5K8N+Gewf3Iai0o3kYWpufF1EvWEP/eyfjEcmkwMQhDY59I68zepgAnTahrxOI4ZvECSM5/7I1owx33moR0FSu8WFz2QoGp8g0wyPjo5vtZKSy/bOCL528V1SOQ01+aUY3FGiV77v1pwmzJsnSUCWdChdfRL9Z1pw4xrWAu23jF8/7v9pL1t3R6LcSzvRJR0NypwLC3sP93a94tWnpyFqB3zNjN9SbfGs3nBTGmBuvJ77UjOLw1we4YcRyE6LG6zJ+vRhz1CQK37FMs6670X/SWA9xaCPuUrx7zPHbdLoFD+DigJZWtpugbcYJw/yrRD146wIblqTnT7QbNLF5d2b8YYIFNfLOBLV9HwJ3rXAGtvb60qmAg5qIyQfweSI06SgRBUk4FXLjRCo6ba/J10GPdQXUmIc3BlXCt8Ux7ObVgk495PPQqj3rOW+AeGmqe87jltGymIjG7nj87QKn4nOKvVpjx9abeGzQGJBLOUayKliP6qVdRLimon+taQL13/9GidPDAZ9gC79zcFnFJQz9qGSkHrIFUs/CcDOyMUwZ897lqXkuDSjO1RFCiuL8TWAkVOfed3O6iMB5zWx/pKFcFbqYvE05ySwnkAAAA==", "Sky Carnival": "data:image/webp;base64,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", "Teddy2Go": "data:image/webp;base64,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", "Cymbergaj": "data:image/webp;base64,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", "Cymbergaj mały": "data:image/webp;base64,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", "Gift Wheel": "data:image/webp;base64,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", "Pink Date": "data:image/webp;base64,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", "Super Shop": "data:image/webp;base64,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", "Hello Kitty łapka": "data:image/webp;base64,UklGRugiAABXRUJQVlA4WAoAAAAQAAAAkwAAkwAAQUxQSKILAAABwERtmyLHjr4/IkNqqlKjmZlWXtkzDRclu9Vm9jAzTzOkGi4z7YaZZ9q3+ZKZ2Utmu0FqQYMqMuL/FpWZlcrM0pllREwAWtIARkSwzOyi33YAWS5Y3Dz/xPPHntW9f/5/Ro0sExzuIb/71R/PRYYxLBcsHtYe+3Wmu2xIcD+zGFWVc8sHi0eZkeQy47FliMHfLkv+4f9JxDzJuPyQjzAsN8S5fyuxITHLAgPgb5nlzQIwywCDNb+QfoMx7/rtH14DM/QsJi9ywIuTsEPO2h0Zg9cSWWC2A3aoiYxeYeCAgVc3iAwzi3dngQN73Qs3zBzuoK+Ah4fdwWrSIWcPV3NYhtoK7KxmJ1YMLzEYfyaGwQKffD6GtiB5mFRWOvthY4eTJCtOMARWGsh7YYeSxWNcZNUxix+AHUIWW7zXyhh5bSPMEHIfY+ASBv5fMnwEz+qpLoVqthEybJzZHTyX1If9xg2bUdzOJYr8DqwMF4fJ+ahLwxh2wA0Vh8lA5RJrzCaRDBGH7SFGLrnGMAk3NBy2hxhZwxj13RgZEg7bQ4ysZYzZJNxQcNgeYmRNo8Z3IxkCDttDjCxUVa1AYyxgjHwvXOs5bA8xslBJUkO56DOSsYAxxrfDtZzD9hAjC5Xxh/NzpJYiufDd7zMUMMZsEq7VLCZDjCwMMZtctW7tu87GWBT0s1O7N6zqnqAvYIxhErbFLDZnMbIwMEyif+VVxiJuQb89QV/AGLOtsK0lds3HmbEw8EfjcCIyIjsWo+YEHsdoImKMPUFfwIyfX22krRwO0bMw46deCAsAAjvLHNW5FWIAwBh7gr6AnlNwLSVY/ZOoBYHnxpAgb91cAa+9ENIHY+wJhgKNlzqQthpbYEHgN0ZgUdAtsfgKmBwYY08yFHBhrL26swUar2xDgioWNkDyYLB2RrXgynNbbKHA6yE4VLO+BBxuoy+43G2vzvk85ZWNRqqZ65Q7WKI31lZwch99TtRfgK2oW26qIPCJUYtqpXkJ3hZCH3s8CleHAwUZfwuuGgPbOMHoRWpfxnttUqZT4nKpxN7DrE95YT2kmlZ05jbN+pSXEkgBrPwVs7zFsRICd4na5/V+OFRpZctH77fSNINXU5UkQ+9W2CKHffR9kZ8fFRRa3NSL7A8ch63EyUPkq2AaBms/qqHP8wHrykzlee6HK3LmXvq+wI/CokrBmvMhHICrj3MVYRtzlD8bgZRIi6ZKCNyPqHnbpKpnLSjvtPURQCqBxUc1kGTwW2CrOFTCYqsPJBn0E7Co1Mmfao8XRkTqgn37UJFsYx4/NlJk8OpFas6xMvajzONNVVmcZRb8VrH1sBgnt8NWAYunGEiq9jZA8gQrZ/o0+m2weQavUFWSmX4UFpUmuJmBgR+Fk1qMyP1Zdh9cNfLGhUxJZiG1SdHaxRzOrIDkJbhHM5IM3FaNOCRfj4EMfBus1CDBqguqF8bEVgGHlJ6k8mICyYGMfpahr7e2QLBhhkoy6HFYDG4TYP0JBpIa/NsASWRpjMA+zpDxAUBMBZKs/jgzkqE3AZvncICeDHpqxCLXYTc9ycirq4ypAFi7e5qR/Rp58sVYYgHGzzGSUY8/F5DBYLE5i5Hs8Q64on3aI3vcCVd0V+yRMYZJYzGwkVtvv0AGlrx2Zu9qSHXGbH2SDMydP7XFmMFgMRnoe7r4Epg8kQ1X2Otx8RVi8ix2MPOeYRIWA4t0rpKZsmQkea8k1Y3gES565vrARzFSARLsmCH5ICwKLd51hQzvgUWhwf+RnJ6EQ1UaygQl/zWx1Vnc8jNS+wL52a1iqoDF+j3H3mKsFEHw8oNTPw+DYhH8QrpnPSyqNHLr7T8jQ5GSz+wbhVQHoDtxRiMZeW48QdUGgxsAMCgUEUG/QeXd8SeZ5ajy7Fuw1AbAYyELfNwCpkicc06kAOISOwCMcwb5kgAQa50TFIokiXOmyCaAPcFAUoN/B4BElgaSYOy66swqJCiUBPmJlZylNcCabhdIUCg2weCSmOTjMZCBb4O1qKG1/xPjA+JQ9nkH0nTvxjUAErtUFpuOXZq9fPpWGOmTBEBn3Z8em0pfC5ECIMFWBgZ+FE5QR4c/J3ejSMzKqVmSXDh/+3gHELskFpMz7I+3JTCQBFgzfvv5eZLsfSSBFMHiHLOQbRWLWorpPvVMx0hBgvuo3vuMJM/fPgGIrc5iMtCraog8YWUE2Dh1kSSD9155YrWVIie/oT1+24jUAwIAgnyLLYuLkSRVM5I8PQGIKSEiYp1zLhGx5tk9BuYu8uQonp9Ok+pVSVIXOQVXJNiwoDxmHOoqgKAo+RgDizVT8vQE4AQQsS7BgCcZWOj5PwfmyExZrGF6k0iJNdNed6E+EEGh4EWZagmSQckztwKJQ/+qbrd7Y5qm6W9uXNt5BwNLRpKZsrTnn8EVIJGjnN8gUp+yDn8WPQcNkeHIBgDd7enRH8/NzTF3YX6OqmUYM+WAgU87UyRYmd4MgwaKXXmOYSAykDP795+bY6H33gfWUOk3QQoaLFjRo1ZAzZjrM+1nv6ouGX3YB1dCnG2GxZuuaSWkhiyosu6ee0s11uEYPVs08KlR0wZpuyj9WkgL7G2by6sT0zhjjzO0y/xzAamXDCboXqO2CakXpxJIrSoUdGfbhuSJ1UZqNLK3U8Vc6+g1TomrjZGXXHsjTPtR46VVkLok2MP7YIcBrz0fpiZW1v9YLzzb2EE6s+3DjPvg6mGBf2fGhwArZWDk7xjaRnVxM0w9sPExRlU+9DyUdzhA3zq8vhJSB1nx+99lJKn8wT3Ph5RK2yfwcyukDoIXfpYFvP4O2FK3tY/nX8KhnuYXfsxI5eX7N0FQ0uIXNGi7KKc3itRDgBd+kYGXNgOCsoLVs2wZzxQOdU3w6pkYfhlWMMBa3zKq0+tFagMrf8WPrxDBAGb0SYZW8UzhUF+Dd/B3IRjUYRd9m8Q4v16kRkDyF2ulAnO0ZfhrsGi6AN9kbJHAp41BzU0FFuMhsEV7/Eu4ulXp7P30bRJ4bsQ0TpD8jNomymwTpGkWb/WRrerDXrimjSBlr2V4hzRNzOgphnZRXlgDaRi6nto2V9Y1b/1s2zDTP0bSrAR/rhlb1vMIXGOsc86tcsfo2ye1q5xzzjah8C/bJ+N/IF9qZ3BzeiBND6fPMLSNsvfgoTQ9kN4MUzNBl0PwPZLUzIwen74wPT09fa2N4sz09PTFi5/7OTH1ggDdTre7vns7fdsorz+/M9btdAVNFRxsn8CnBLmmCSIiI+Zw+3geNKPSj0aKdSPY30a7IHCCRooFgO7vMbZN4FMvXwsA0gSgs+PQP0/PK1t47tKp/S8BpHYi6247z5YO8yR59X83GambxZvIq9P/k/7hfzO2S8Z/eM6h9PPT5C64ugFmZ/qSLoBnzai2SvA3AUi6Ow6ugdQvV9xKexd9mygvOOMcGuucEcCYN3hqi3jeNuIAEeukEbkyAvmBtkngh5FYNNsCt5y54kN7qPef+QWBNMpiXdojSW0LZf/HJmCkORZv/Ql56bbfOMPQDpFh559/htTjCaQpRt7tqY8/F3A/ZWgDDX4ScHsukCc6Rhpizb/z7ATgRmQixNi8mPGXMZIA69NZvgRNEXTeD4gAFpMhhqbFyN+HAyQBXrAZBk226HfYHpk1Kyh/Hwb9kqDRYlHocMsX6LVBGeMOJCgU26TSFiseJ0NTQuRXboFD+ybAn81QQxNiJP9jFSzaWIDnnSA1aM1CJM9MABYtnQATp0lmUWujGclPvR8wgtYWASaOz5HMguqSafQk9cx7LMSi1a0Am/Z+4RpJ+kxVK1INXknywu3bAFi0vhXAvOzg2TnmZt77TEtm3nuv7J/7ZHrrGkAshqIkANAdT++cnltgtZfnz6Xv7RoAicXQFHHo73Q3/Vmapvd8f252LvfSPx9N0/TtnTH0OysYriLWJShc2e10c9eg2FkRDGcRSZxzCUqaxDlnRbAMlJJoRVZQOCAgFwAAcFUAnQEqlACUAD5JHoxEIqGhFwvVSCgEhLMAaoEKf47sZPNeS81mzf6vyVdenXfma82efv0NfpP2AP1y9Qn/I9Tv7eeoT9s/2q92T/bfsl7q/2Z/ID5AP6r/j/Wq9R/9tvYJ/kH9e9M79uPgk/q3+8/bX4B/5p/Zv/j+5nwAegB6kH8A/f/uUv4d+Ff6ieQf+A/HLzp/GPmf77/af2w9WT+38Xnln7v/rfJB9m/zv9r/cD80Pij/ReFvwN1AvyD+X/5f8xfy9+dX4LsjtB/v3/A9QL16+f/6f/Bfun/iPRb/ivRD68f6L7ZvsA/jP83/0n9s/eT/BfMX+E8Hb7n/l/97/gPgA/mP9U/2X+N/wf7O/Sn/I/9f/I/6T9wfan+df3f/lf4f4Bf5R/P/9v/dv8j/8/9D/////93/sl/Z72O/1nRQ9xbUDN2iHy0Y5P6CSiPqE2PbLbE3wXy0Us1kX1M2wmOFns/SAr+18sCbtHb+sRtcyN+u6n5qzH5tLyOgJIvqiQt4vc6b0edCZZF3lMgsDqqawB3/csruwQhOgRyfmcyiKgwrJnwLRhe9w5Rq3jUb8zLelK2E7sSFvA5OYcbiKoZgu9CiR/+vJyRXopEl0gFefgw6cILA5xuXGVBZYfk1//PwMTYF73I/98CWqlSZrN+evtLo6r9vuz/l359KUzRuRodqShAxxy3OYlNiZ1qFKgW5sdCkl/rgAw9lkcooLGDH4JD8PgWC+EAymbWah8BUkMVZmsADVmIj8GSJi/lW8OW9OXl1ua2jaJ64RYMN2OEJU8S6/Me1m7w9WvKByt2VytnsmCguAd9x7T+4+sCsebenFuvIAugnOKlgOotG9VziPf7Hw3Zt301L8THFeYLVm8O/XctUoOHz776G6oBl+pWZRG7x4oaAjhCznCh7fAAA/v58lSbvwXjaw0t5vHf8HvBxbePMuEy9HZjdzh5FEfuOp5zB2kyBMAdmC+aPU7yuuEs6Dgx4sDkrHRlDOanRYuU2w1XATkl+7AEDRbHozllOTkHbrm1vqu+AAuV0EW9Ruj9RhmQgbg1V1ffK0rimNHPvxZWf/Na10x9r4W4p9xrzQbks4Bi38hK5ClBPENGrqibJ1/srWHFGHeOgCUigLcfoDlckAH3NIn9YfzQGG8VSFl4mmeYD/hjMtf6rZsIePbSgAk0xO8wgu5AZi2pSCvXZmWsofhgL4+nh6HVsRZl6Uydtdu9HILaRXToYXt7LNP1lzL47LRLoDTBuIcxbydMHsWbgjqlPkwEdrKMv/yCAg4zcDOf0Cb0aAenEU0szOZk9Q23mbfX3Z7seRiNS+eZnAWAJqXOVA1moUn5oUJz+CQFoYiP5SjLqcLYqH2Gb8z8pvwmtuqJ0F5fs6Omo1iG55Iy/Sl8oXzn5HBPY5/Fcy4X6CpUbKT6tfeAkM04MQsLMVLiyxLa0aRgtcvs4zsqUsZsX9EQ0m+DIztzblMs8oISqZ24upxYA/Ok4vzfqIVz3MeAFhkfxyXBXY3qq7o7/b8Gdem+nDZnIw9V5demJdlgneP0goX8J811fr3hJBLB+sS/y8e0Ptgc2Ezra7LlQje2axa+0X7NbRq1Ah9uJD6TberYHPviuC5DQ+DsVh6i9y3o5DkeY+sM/Dywj9iQUzjp2pMjNYxm0BxiCUU7b1ISya9yX+LgvVAtB9N/FcS+elH2jdDhTt9bylCOmhCIcO8jxB4TqopMV/0ir15gLlqMr4brPXIVTaLglRPKnEoylTYmff8ambBW8647FdYSagxvmUJWE15VWfvxsl713yPHtpsMTapveUfi8+HeXCwrL+HevvqTPSXDBluEYM2kARd+q4wzYjTK/DCkrY6skssPBbSvpH4VVtxRv3fe8XSR+0K8K5+MYrcT0PKySD8ODgw4BYtObdScibw1DMdsvnxF6uEMMO4Xx03d6v/d0ilbzxeRx/+EFxIlwhU6TQYfp2hdwG1iqWUTFyF+Z4wMoZF3gR1viWOoVNTOiEOCzPkBodeTuiYraqQnBrgbHoQofWJxHHMUBSeG7GmSn6DO/k8b7cYOG3zxEw9YLyVeTSmUzQehSbcwbRfPJCI8XsSbUwLddE2rLql6+QuzmXNlN5OdasBn9hXn8hmDnSK1if0AotK/SHFVKt8aenVSLB3Jv88PhmvI4f6aC6U/4IMW6P6lkbu+YXk3PQB+u5rJEHdgQ73n5VqnsG17KSa++bMySWfxHVnUkeNIIR/JFGW+1pOWGOtUs4i8WqE/Hjzcmid5m3dkKv5lED8LR8gug0yLHMhVg98SJDNroWQebGC1VIhi6LD22kUJk1901FxxVlTqUUmvHNDlXbuAFhR8tNQA8b8/8jE1Gc98RIY3by30RzXwMZQNAUxVFU2WIcdP/C6waYtnXyV0uanCvNBhAvN9IfGIGtXyfqEVK7n5oZ3clr7g+C6/Eaz5XbtvDE/5UFYlBQD6sKkoj7s0L2sikRPIkT3AL2644f+Hc6vda0H9v+y9LnYJjNZeSIGVaa3BK3UjSsSeet04w0k14tmBtDYfk8MPuzQCPNv7S/HYMrZiNuoLkewEaySK4cIfwE4cjqKour+Xv977E/BOXgldxF1KE9TU+hnc98zHHBBvGtRAx+5uFzxirmf9eC4KD0XzFr4hNsvYgfLwzsOUx65018J07+Vq41hUBt1xtz9OnHfjjWNk2RCAB8opxXUGPQkaym6pEfSVht9Y996stZBRqHXJMvgYptHQc0rGoE3WSu7XmuYL1pQiMNVOfvmtJ1a5fVSyvzQVNvE3muv1jd/anwBoeO/7csDmhVqsFQWPcpjIlMdZvySqbkvERVNvM/3c1ann20u3fXu3Vdqv/7vgzqzUl/Zu8BDkb9IxLV+my0nUQPbw9+vIgWn4OXS0RB2owV+z/zBhb0oWBwZT0naIQUmq9Y9hsP2CLGhpEjDZ/OZuJ0fKOzX9CCQj2yP7H9j9bi+3JapGhBbMu9qLHalXFniCubRTgPtcpiQYxY55xSE3Dt3iKHuRr2HG205ZAzmsxouV7pkrMSm5BPk8ytxO+40xzcU9yf1wdEDe/FD6lJ4rn8PPu5/w9mIlW6f85kCQPHvALZMcaSFXBMyso7sXEBzladEIOU383VYgri1ML/d7m0xPBQHYGfMiO4x+Iw4Iy+4d1zPURON7Fqh7ZlMNS7UweJSaufrKSHdsy1szdTxqlQnZ/O66cpDyXx4E5adMalbcqG69cHattMdYTA30vqe+9k7k5ySvEQy+3E8TcKRQzs0Z7RLtKz+y8H/gL1yQzsr8fDMvr+kV9qdn4hjjWElGQNUCg04CKnCaooqV2PoR/KO/vBX/8BM7tmfPiiEFUketY5Uobnj3EdvFbwjj3pqcBncjSnMNfTulqsEAHA9wK5/cqHNceSv4trEHaYkrkgr3xjrCuqTMAd1fz1NYY0a/7XtpqT9n3mr4eFNo7Vu5ldSoUEen7lkO/rcM9Oy9yr8oa6ZPR7vpXLhFGmo0aC32pqOVTv1+eIqj5grzr5jGe65xhRcB4hq3x3+EJw0DfU+MmoLK55EyQskSSs2W9p+D6dB5RgzzijWvscQEdw1waA0FSpKgLMOeGW7TKzS42zjGUV4N7TqWsUBl2h39mPMZ3ZHXzdObqDsDfXnabGp4zyFex2fnFfu3v5YeFQ6IRVGc8BEvtSvWn/wyeLELKsHQJcsC9a8GN3D3KpfDAWGpsQ69pi1WhA2wJWUV6Bjm3pv6SQKB1lFX+gVUEalhkveUcHlV5s4X8eDIGpBu5UAqjmwdp/xF5NgSeRCJ5QQj1AlWnrHLRIdaJV+wy136m7O4mX3DYdMweLx3tCszASrZr7Ne4eKMzJeZq/LeFK8hM4Ubrm76Sc+WNgkQU6yl7pOvYe37qVne1/NDFxfUdp5gNGgwil99ZukOAYNcM5SzomXQ7EB54Np6kDZRX/H/TsMjIgSUmXIIvpnnEiCyXsuBpDqUlM88Q+mmt7t+9hK++Hvairr2V/Tm5Amt2LPrYSM6mo7OgddenRCIhBb9yEvszwJlJeojzU/OeDnfFXTqBg+pkrkyLEVUAP3AAIYARQqFsrZCkKBcWqoQTuFDp8lb8mKwcQ0IkftPE9X4Fz7PiGVTF/xEcP0I/Ebz8YzwCBFziD48Eo4T5ECIuB840G9lmnpGQxxs4NoyiMQfOW02UVqWoVS1QPqNlDfIh/z8m2ZsoJFLZBvTRY4v5jPhKUmZBmsiwJYSeHq4WBD6gVVrvbnhzEIRjqQ+pRPJ/5axulRQm7mXCQPwSMycXDghRmJxAkKk2qztOCt+3bfjdS/szpS1ejzva2lUE03Fpqe+UrYlPvXp2/ehtmMulnqsQFpGx3ABIpH8PATIxzIfTbeYjExElhqb8aCpzYDqstQSc7abOhaR8+u3K0VLgXLg3wfBkID3buTtFuspGBfu1cGXS6OyfAG/ny53cjBNT3vXQTMxbiiEcPrHGgR3XPBWtIOUoW7dEoTivn3AVu3JEQeX08ylABT3KVR2M0zijBEw+OMsmqeJLsupLOLGQnk8STW2HH3eNO1OE/Hr6IU7tZp8PbfmUo96CLNCArimR1t9AJ0qCrmvhNyBnjfa/aWjPivahU0j5d/y/sMX6IN7h+pETki54lKTT2DPzbP92bB+T0CKOlNbbFktctks5jKC3La5YGelg6mFHsm/ET1nJOGMQYKrQCXv5W3WeYoKvw0eCfvS97+pyhbazslpqALI4pgVHWd/BLrWj32xxJstpJIElTfLVZ9aFVvPgEsWyb/m+vHygTENguvEGTD+dKYjbr5Us41bxLuFwU44VqAJzWBCqiVJVF756PAjumnCHRgWGvaeX3ldRqrsGiaz8hhJ/fC4JtLh6WuqXC+EJoxrCjRgXGB2R8q0w7ICRt7bnRpjYvyiM1RK9v6lRwYUbaIz/B+6FQ0uVG0oASHfts1rzBqevkIihI7Uy5E/RdC8llo+igdn6AAO6h6JXIG++bUZ3hoTxRQkbvpe289bSuagR0vdMf07WxvuxBsQnjqjxN4U3+dSjgUvX1PLVeUYJdXYaqxpbju8hYKVTnmYfXNHfYEkrt1vA7cp40AldowWaxfrNOaYIRKlao9PGGH5yD6chVn1sMaVcIVTRyv4katUN4rt0LZIWT1OsDt4RuMQBUdqdQAyu6/XzMF8yd50403bdgL8JJGwIXeeAn2aWwMwmJN3s50iQcU2EmUynD/CcJhmg26fzC31sduw6kL9bj3+LNhV/JhMTcp8cMoE1bSaOfVYiU8nBlBhanNIww3dEGuxcz3QlZ2Mcpnz8mSaqcga3T4muFNWnyXvtL1COe6Fu2LsDoqkZyD6WuwF9D2IzkhWKd66jwK2ld47TsvBC/iS+AWGgNBX3q/w/gfid7NA6VBftCWrp+i40npzN0GriqPiVpwk9dTzQZiEvUo5JsPLe38iAoFeVXGYtiKckMR2PaqlgPYM/Z0o8i9Ldd4Nffhn+p2AjTIj7KxcQ18GyDImaRTY0myjfDVI1mHg+6LgR1RJvwQfkW/h3vZUHeMvmcz/WzPJHVqLd24z24+l+vq+cXpwvWgRAZ1DADRUM7yK8AihbRAndEXGwIMcrBpLqtIXjOGlxulSPFhIbEEzvrUfUXacOSJlCZ7nY+LhzqfTpoFVL1L2ku1DGkUZuTKRvAjf5V/3chBDdF/CWrSO6U2SKqxte6iko+DFpKtbRftKCq3qClCWGBYtf5Da2Dd+nxR3Ko+++DwRNMOypyrLyfYihWqpwYGsnyr3FbVh6XuXbrlIHfncuAbiI8OOsQF8qxkE3iWpL5tz1DnJeFl6e0LpcUxqIQRHTqxCQPiImBChhbkmATiosmimYl+VoD7nReYhF/Gva7Rrar95pB1m2X83kMp+hnaugKwvyr8un26LrF3gNHlUDjXRpAzREjzKCdinRHeZ+FFSP8SfUk8qQW3fr7ipPdXAErRCuT1mpxdyHO0mCBpuxGjFAqFX82SegxpGt+qsv/rHs1il/jIAAJMYj8gMylzhMuW9QbsAOf9fIUfcx71I14U/R5AkKAFneml8gvQ3cbyyrYeXIxfRsY9W3cyCPFngtcs5zJMBF+veCLXkdqg3UgpVhMErsuraweQC2bqp3LGJKfIOsp2ew/HKl/Q1kIy65zW/TfG6zxasSNeT1OuUS0/uz0h/dx88CmDSzRxP29B+yFY5/JMfEmEVRRW58BKQiDGiGYDz9paQ5CZvf62/fSmW/zaBuK+7oFkSAe+aJAM4VmLAbfvTLPMLdUmmAI7AQSmqrM44w1rqovpB3ASqoN30FoM8O4lkK7gXUHfLXxPRjOeVNJekyERx7Qbnd57YUEcxfpqHKP5wP6qjoZxu+rxGFtfVcq4m5gAN3TP8nw4ynYLMFyfCnxZmbAjPHXEHSjAtC4JhOs3L+rF26Y9eIMeGEj5CEB1r/aeoHs0CsjkruelWgOdRbOV5I40zQpEy9iRvV+lp/11gCN5bW85K7rmGTHptqA127x41HwZAOB1swDXc3/9HD3Ne5GJT7SRSdtLRS5L8TFVSaJ+ihTDEV43x9ugfgoNH+sPz8VAsuAj96T1qms3lKjV4KTzsrunPvZUUth686WDlRoLlkebM9O1yLpUOCx0OW8zRUaRjwnZ4udGvyv4LJvxrX37J/Szv15oabFowzE6CALyg6nGEIvHIHCRkkIVp47O3UYZQ3BltQT/ATGxWISrmkfzGiGxHIQ+ROrB0FUVGjWojqh73PwHxHEXg85mii9kg7wLZdGZ7ftGLwGTFVNEGLJ4uf2awX95ljYT2Ii+nddOavtezb/G/ME8I8cq/Pe6kj9Kj9AyV1rF2uyRrmYJ5bc8RdY5m2l6V+KAHWeHRsb4WMLwaY7wu5wlwZkzeqnJsfK+7B4EHApOvRmaHmtcur+UU4oIiZRUeFoNH9ZUSrmKaVF6EARejfb4ExmuoOM88CeZ93yW0Dagsne0IbhccSYYDTHM1GErKQ7C4aloa04JfMsdMzlFRKpZWpSxO8/4kA2ephhfGbsPTOAlMtcLZbNUrVl6G7q2ok4yK5tXZzOSVc2JohA0/kFcv59vZr75zdsMYrnicWfx7ejfhreeeng1jR3Zj4xslBv2dPTTfMssf6oTWEtO729h7iA+Yn9PKCSDD7qovRsDk80XcOMlDeqsmy43GKSlXMRtvA0HgKm6FQFv+0tUSeKm/ctHZjoNj2/pDa3joyAjVWastUv3IcXHEUYqx0g7fkgN8AEIkki5/ZfYdccZnb10qxvTeqZHxZlUOA/huy0awxnMPxN2mA2NSwJFrrUKH8pFC0kBLRn0GupU2bP4uSVp1WmPm60NOBsj5iFhsQrVKjedQVvjhp0qIpu+1MthY4Lt+kby0CFQRlQiXWAfiYWQruPAb2c2VQ+iwWHVe7Mf7E8ipCmzAxujxmIWDV/ox8Pqz4fbMfszR3JXv7iT3gdDSOiARynG2IO5XAxHnEHtnpGP9mLQUcItS7pI+B+QNL3Y8urxnZQNqa4vxIthDfj+iH/BK7fWr31OQp5nK4FFBYHvSTnjZYhg9epb5M50GJeCj8hkKs0bgUOKraeNOz2fNI6Bf/PsXky8n+dvDKz1Z74jAApAU1ViaxjNz7aYzqwYnYeWxHcXuceJCXiryAWPB3UnEpC+0cqua37gR+Is0bH6aW51R/ibZ7bzTvKAZMDSkWbH8G/7F7z4rQwBF79/JHcPy5aGIeHWklAWTIumsIcZwFcP92I/9h9MKjFK/oJ0ef/yWj8lf/4NfQofJfA5aCp823/lHYcGbVAXR2vwclFpu6pXwH4RWoabR/v4qwDtMFZLE8cV+ggPEbiTWHryB8CxwyIWjzAwTH52LiaFLKzso4jTXkP/CRrwqcALEYAAAAAA==", "Treasure Alliance": "data:image/webp;base64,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", "Cute Party": "data:image/webp;base64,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", "Fancy Toyland": "data:image/webp;base64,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", "Happy Moment": "data:image/webp;base64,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", "Starry Destiny": "data:image/webp;base64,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", "Łapa duża": "data:image/webp;base64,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", "Lucky 7": "data:image/webp;base64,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", "Zbijak": "data:image/webp;base64,UklGRqInAABXRUJQVlA4WAoAAAAQAAAAkwAAkwAAQUxQSB4MAAAB8IZtnyFJ/v/dr3hFNsaetW3btm3btm3b9gdr2zzea9vmTFdEvO4HVZVVlZn14ZOImAD8v3TnAfFe/kvh0FzlvwqimGPXlz56YdctBgNQ+a+Bx4kT2PCb5zbygP5XwOMUWi2lVIskX99SINL1PE5kMDa0lMhn1wO0y3kcyBrzpkjeNR7a1Zyb9ceYcpEp8vs14aV7iRv0LRNbDowbQKRrZTiXkW1MxmszcV3IeUUP9mONbbXIuzPnuo0TAA5z/xysPWSNd3sn3UWB2bZZ1c37IxPbXuO9PpNu4rHGY3+Rn/3DxA7WuAN8F/HYhmRIpLGTVqutAK0ycbkUGzFGI5Oxs5FvZE4qDJAcTkZ8myILGbmr+MoSDJ0RedzzjCxmsq8AqSqP7bkFfCOPtVhjUWNtLfjq2okf9TipE5e9brEwNR6MrLo2J3eBb4DeX2gFOgi+urYkv+xx0ujbQh1cbRO4K3yjnwq1L7Kq8Jm0YcC+GeocAJXzGYpi8ZdJ4KoCgJeWQuTZUAAOw780K0iNJ8GjIrN9D50U8JJrKwaL/8wDBcQN+oypGIEvDVWpBsFw8qdjhgOaZzMGJn44WBw8TmFgIc3SslBUpPrrzPjFzoPhtJHKwQxk5L979GDZCZGFtDhxLXhUpcPwbzmRfHd9QNQJoHiBiWTkrRkG/YsFCTwHvahOxcJ/MiXyibUAQD2Gf2t1DNxzqgsZWMjIVwZlUhanbYDHOiFYSuSLhy4gwCyPMbFh/PM3Ggtp4a8loahUj9MYyJhIvvbUU//QmNNYzMhN4VFSlZWOg7QBGW5gIJki6xObm7GYkbf1eimJSP9PXAnaBiejvmFifYrRWHyz6UVRUsWaIe4mvg1QLFZLVldOs7QPXFl6cDz5LKQd8DiJoTy0xP2hJVH/AOMP06trhzi8aak8ZORiTkuhmI5W497obQcUK7FUwW5CbwmcR8+TKVn8YQF4ldaguIOhRNEeHAEtmijQ8zAjafxlRQCuNY+VYiwRjZ8tDueKBcy63RsMJJnIh1edFNISIB8xlaj+aEALJDLs4r/IxIZm5NcbiLYk7nHGUqXEx6aAl8IoFiJtwBoxBvJMZC05vFQyMvDbfQEtCqT3qLsmktYgkXfvM95JC9KDWf9MVjJG8sFxyKQg9dOcWqORNN46H1oV54HpP2FiwVMMqQVa5DurAa4oXoHV/ozGaGcAqpJD1AMYsdd3TCy4kWSoJctDRvLUUfBSDMD141CGyGfhFXkdgCHznvYdmVjwxC93P/wTkrRcTJGvzARIQSA6/BvWBlYXj/wjNzvzy0hGY8EtfTo9MGSPI58xxlxk4ITtFL4gyHA6+YEI8ipWHiCZJiYWPvH1Pp8BwCqBIR8j+eQYZFIMjz1r8TRoC8u8/T3rYywaI7cSFe8dFnmaIR+Z+Mn6gCuEYDS5IXyu+qk22uCOVyeSlgoWeDwUABQ993CgBUbaxT3wRYDrOfvhySEtiKB+rl1fIGOxkj3brwIAXrK7mSwfU+LT8wNSgHY7750DsMZ7DIVi5MXwdXCSXZHM8pGBAztk0CKoShsaOlWMfJmxUBYnzgtfBxGsG1Jqgcn4n+OhBeisx4jXWOzIZ/vE1UEyrBkZW6AFfrciVEsFj2l++7NQjHy4D74OyLD6D4wtkJHhBkBLBZVlJtCKxMBHB8E3gGKyRznQCs34nwtDS+X9zL8VjIEvLQ6ROnj0PsLQChn45zJQVxxxzjlpJs4D434uVEop1VjbRSB1UOm7g2atMBivArQg4tFQGymAqbe94S8WNxnrQ413j3VSBwfsQEut0CKvGwsphAPGzjH77HMMgQrgBH7+KwZY8LfffPPNr0lyM/gGEI9NaLEVMvKHheAKoOg9/iuSfP8AQD2w+askUyiO2f1LA8CoZVZfZ5V+SCMgwyaBsSXW+JZ30jGHWV4nzSyRt40BZr2DTNFY4MQl4UUErSvmepa1lljjSfCdcjrzN6wZSaYa71n48gkMicVO9uqkTgBR9Sq5oBj8NENLZj9PJq5Dits5wKaRJCMLH/kYHNqrGHQnk7VAclZ0SDHrQGBOYzSWsBaXF20PBNiRIbYSZ+qY3MZcNJYy8D60C+KxHRlb4GytiJMWoD8y5Sppsq+mEMkn6hoBGTb8gCFPsvfGOMkHQFr5ogoYuRI0lyC3YuwrjDlqvAweeQUj5wCkhS+ryKFvhZkgTZBh1L2MsVEyzi4uj8iwD+w6OMn3XTXUlsglyK7mT4qcDtidjPWB3AaK3NpzHXkjnOQQ9xZj+aK95QXNHQZdTJ4lmgPisMIzbPjtNlDkF8EN5I2aSTOPjThQvsBToM1Ee58m7/OQPIDCHfzs088+c/h4KFoVxQ3k+ciaiXNvsla2YN8OFWnmcQZ5LSBoUdHUoXVxeJC1NdDTBM5N/j5TyWjrw6Fphu0ivxgsDi2LqnNOBe1UmfY3/rMctAkcJn+YVqYUXlsPiqaKrRK/mk0ciq1Y+Df+swJcEzjgNobymH0q8GjqZB/ym9mhKLrHwr/yt9EiTcT1vsNUovT3vKpNFCuSn80Mj+J7LPgTj0DWxGNTJpa4xnPgG4kb9T4/ng4eRVXvXRN4LPTOstAminstlCnZV8MhTUY+++Us8GgsznvtTL1T1wAOguaCmQZoZWKNm4lvAAE8HBqKCjrscMh1FywAQFUAwME1y3AMayx15L9DGkEAQb0qgNlPuHonuPYp3iP5wL5zAVBBbnH9rzGVy+z70ZBGgAAQdcBkBzxK8glo+xzWeGSAZLp1mSGA5MO4SCsXAzeCbwZAAKxwz9ckJz66KFz76ufZ83GSfG/3fkieDDukwJIn3g2XRzD6iKdJ8uXT50KHnQJY9MbPSD40xAkAcYBkfb03sQLe1yzz3vs6J9O9Q/L3KxbxgLrOAE4FGLv/R+GNPqkDBPV/0MrGMLAAcioW+/ufF7ebGoA6FNF5YNjUIyCAuMlv/vDDO3beeZ8qSLx8l9123nPPbfshADBmGg94FRRVPBorNmIF74oMgABQh0KLkzoAWx12yCEHHfITrQIsXHLwIQcdtM8wCACIE5RV0PALpgpIaQ5Upc+yLHNfVkLkcllflnmpAAAqK/8TrRI2FEVFqvZiew6wEu5Hpq4KnAAYcUYKVZDstR4A4soHLLjjM5/TWInGdx/ffFaUWkQkw/IvR5KJFWkk/3xpMa+ASAnEOzS8kyHExMpMMZAfA+oA76RYogD6e2Xq7W78OSZWbIpf7zAa6O8HoAUSBXq2vu2HT1/8lFX966VH/vTjmXMAokVxQN82b7BhSlZFFtlw4Ml1BOIK4dG/zetkjJZSYlVbTGaB5BNrO2jnxGGW58mY2A0tJfLOKaGdEmCbyJjYNWPi76tApCMOg24jE7tqZLoQTjogMvhxBmOXtcSboNI2Uf8Ya+zCNd4k2jbFTqyxKweuBm2TkxkmRutOKf4xSqQ9HmczsEsHHg3fFnEj37LYrcx+GAJph8Oc7N7GicPaI2743RNS10pvDm4PBHiCsTtFPtkjaLPKudalgl0A3zaswy5lXBbaLpH+1xm7UeQrKtIuKFYM0bqPRS4LRfsVezJYt7HII+DQSY/DmVJ3SYlnQaUjIjjWGKx7WCCPhhN0VhzW/oKM3SKSH6wMJ+i4YtwZiSl1g2SsXTAKDkV0wBKPkSFVnEUj754fUBRTFLL9p6TFVF0pknxhHUAFhVVg5F5vkLSYqijFRE68ZwVAHAqtgFv+mjdJWoxWJRZDIvnO+fMDoii6KIDeNW78F0mmEK0KLIZEku9esuogQBRlFFUAfUue+uCvJGkhJCuNWQzBSHLgiXNXHAxAHUorqgAw7SYXPltjwxBCTGaFMbMUQy2x4YRnLt50ZgDwKii3qBcAMtNKx1356gCbWgghpGRm1gYzs5RiCCEYG6ffn77m1HWnRr1XQSU6zVCfzbD8gadeduuHf9WYN8UYQi3UarUQQogxMfeEX9649YpjN513EjT06gQVKk69onHflHOvtc/RZ135zEc//f4n2/n3H79+/vptF5x+5M4rzDg+Q2P16gRVLE69V4fmfWOnnH7p9TbefOsdd95xl71323HHHbfbfKP1lphpmsmGIqdTr04EVS/i1Ht16KxT9V6dCLqtiHPqW1fnRPD/vAFWUDggXhsAADBcAJ0BKpQAlAA+SR6LQ6KhoRacrggoBIS0Btgve3oA/jP83/03CZ5oAkABagjnw1m0UPtRXye8xVT5d/Qvnl/2/qY/THsC/rH54Pq1/dX1Gftl+0fvD+lL+2+oT/af8n61XqUfuB7AH7HenL+6PwZf1v/ifuH8BX64f/L2APQA9ADsNv5t+In6jfG/vv+4fkR+5frj+KfOP4X+3/3z/Wf3jnkdF+Kb7l/jv7n+5PsB/rP674t/BP/L9QL8e/l/+O/Mj0FdnjsP+K/3v909gL16+f/57+yfvH/r/SI/ovRL67f8f3AP5d/SP9n69/5T/X+LR4P/rf718AP86/rX/B/w/5QfSl/Pf9j/L/mP7UPzX++f8n/H/AH/Jv6D/sP7j/k//d/nP///7/vA9lP7X+x9+sDekb9KOXw0lWTuB9HXngzpJawvTbpoQ6aelf8+70Nk6nnXujqGdvDVM0vkuT4vGU3pyLZEX7R/JSbElXtyEMvUrLRdVB6WBybUCyybP8JT/zAbqB+AcfZIT5TL3A47BOUQs7dTnqNqQnNn0yhpSOwOpYGCJsIxnnPNPgUbZyE9dqYVF0UuITC2tfb0i1QzC4yn+t7+n8ZJEJFwjh5/EwrdzYQcMGztZtJfkWat5Z/kYR/jw3mn+p1XcoK0r+IRmEqDPwPAnMWZDq3w8c1jwxRodqTZv/UFdTAupepF6aQagGv43AmA/KcaJghcAqf7CMzQKNGa1Xb4dNpsRPXYkIVFx+dyUk7eqC30bUSUHq4b5RjR/fXYx3QX5KhCz/P4HrDWvtnY0U5pEF6OQPWI54Z6vUtEbudXmHTAtYcxjSRsV+n5cP8fLjLK5/wq90efg7nFzeIfCJKLsIG5MelF/zZgMeCVnmJfldh5lnUZ4eoxdMQvWU6ewpfWLjA/v2vsOxs69xudC0v6qy9hMoNwqIlvGlNWeOp+yXl/wwo/DjuLm7IJ9Upa1of50dbO1+8a++DNI74B+UGgAP72kaA4j6cdPh+PdPhkvyXynfcVWsF8TOrdJYYHplXUhmbEFsQPyNBrdC3xwqvSaH9NLH+cSX9TIhJKbm+M8QcR0miqBUVnAh8G+jPXbm4ll3mFXscxDPE8v+IeAFU8xT42ZfiaMoqjh4JGrmN3/IBPB9ZwWlOoPqW5TOiJl7ew0qkDJJK2m/mr7/ltQntV4lMYehbotwm2exixl+mSxXymfFIbhUgN8RmuLUQRcWkiwfhoSlw4SWCrPwRh6Yd6U5CAxnuf//Kw/o/3//ysdf2n6ofx8H1g9V31LJLjCfsADJ9Tb6sgmVO2jZpmEGmBMOAzr88e7n1Ys/YlnQM4xD5xUtMQf9qoLspHaMQ7t4c0j/+nl+XmQfaiEuDWBhZyz4IDVqWU816DSWFMRuRQC9YKZvEXnvfyBvmAWy7yBwcPKY4y/8+jvFpKDPenLL0V4uL/xRA6FAZq9o0e0dDhzb3cGXEG+WxHmrW3IaeanEpxZ7LPy4n/0mTb+nzl1tPO/L6u2cS4vMsbfKYGGPkp52jLsVUqvAKpu5XYxqNlxLINEaOtIXsFe4A+z+f82pyAxh7yUR4KQPfgRblwwpK7IEnR5ktltizrrA0dY5yC9KvXD12CnzLFIpBWoubdrX56LXAQl/6yZeVATBW6w5ZGtWDV8IQNrwD8OG/aktvJSQJBpAEc5Vmx6BlgnWfKNEjLDOzTlXrRDwFobLzSLSTuAl6oFspCWFsGZPayij5Mhm4Tq1ftH1/qATwJDnszm55qkh2kcu5JQfHI+pVzGj+aSVK3+Ns8mu6ys90yJH7Z5Cz9MvDTTTObN8zruh/pXbjkJv2WPh4S1uPrRJjWduHrmDmEYaKdtQpnQHLcfCeLq7tzSVYaqHESD/5kBf67dfODc3zJjEzvSb6d92vNohO4wCibMAbzcNFIlQzPG2E5Hba8YHrc6ail28mfMEzcHdMwLJbDrAuHTy//y93zEZl6GD4hAHyMFusvbuBNImq+Q0wf7i6TK3+Nog48tdcuRLu12BNgyo3PdqlxizIMDiQMPv9mAx/96GslRoTH+xk7eOJpWURubdN+uIWZS2Ig1vL/Hg2rxUd15vFwYrSXJRxXimiqCLCX/lTn+y7V/o6EV+qD5vd+q/6mN6HV3Y0cxtgnYBBkbQnhA51jsg7mite9byTrPXJEjq+ft2gDNNL7w0ErQJgWFrdHwB5v+BZv//ID789FnfdLVE5bpW4JtA6O+9PjV+fswoP/NrRf7xm/p35ESUb3F0u60cu/pPTP/hmE1PyX7nt+lCCWC49aAMNvoZjEyEyroGZSL0CYGWTzc1Zn2Ej5L4Zgmbim62HkMbpjN28njhgx7ZlbkHKkdkHmUtn8E8LWwPfcb2drx/k/+ft8DG2lbUXSaOYQQt+aWmjaTFYLxOvEe3xJB9lUpzDHNKxoBWDuXEwOWbUBl37aynmeTSyHXogp/fPqfb9E+DyW5Y+5p3FFlGqouHUJeGFvlLv072lXH40Ajc6WNxBOqYS70xY4+O4jIayUHTyClqpcvOREj+kQVUARkf10IjJXJ93KaQjD9kP4sNuamSifdbjVKEHhtWieJZxH016WndombvU9M0bHBpuuh8HQaGrImHGCu6Axi+zIw0afPYYlTzErTVjhqd2Dx6p9ZUBNXiF1nsIOTFZHjKuT/XK2DTPqw5Xu84WOtYZxdIELTy3L2wbuBgZ9vwgjHdCLBJ7xSWBm+HzMFpxzzM8foPsyCunW/HmzopaL8nGk1o8D256Ia0jWhK4m0st1DL4ey+OB2IlBQAknUrOukCVzP8UmZ/5N+3nVH/fHa6llYc9z+sUuZ5tB9RW7H06u77/1Iva6O7Y6RaM+DEnmPME/88//QDkXe8jAIyA+i0miTLV8cCwdx0QSfnJU6qEOZXL4A9H6EU/E+tUWysshkA3zDunf6bxK3UTBbD85U8Zs+nNt16ce81/+CFVnX/z9rm0JLGYg5yxpmrmR0EaUTk/fZl1AXnPmqaYytpUwEIf1SkQM+2/kBs0Nj+TAbEe3v/jnS+ZJd6gJ6kZKzr1mX2xL4OtNKwth0ov5YFbDUJx4C5pG4gYnwWfuf/yhPAIRwsZ4W687lVS1LAIztjq6J3UyMynoRGWDILw1DbdnzXTIm9rLrgjn3sVBzM9YWK/LOSoovg2DtVgFaj4B2f/zLKwA+Cp/eyWinR4w2YZVaiOa5Zrjcey5kxH44Z4QQeqhAcDUGiHutgYI7a5G1/kYBBv+aW/FvnNEqA9wy1nUBpVJ+MoWVTvTf5Jo6sO8Pvix4qFWq6tv6d9GziONcx2KMxThOPfPj6XqO26IW9Umuq1FGre8vXqn2QnE2jAOihad+h+shhoAdHA7AEgreb+8x3DkwR1LVdGTVDg8abgvjgiqLSnYdA6N5F/+FsFpnXrTUxLj3+6ASubNmxKtn1Hq5Xr8n0HMs3pKeiDGL5ngRXMdD3NI7o5cB1Q1123xD8qumYRHBcNTrNRA/TGLSB+KFvFEk8vZoLMdCx9cMnCfE1tTHHLRaYoLM9ZAojarqPkCLmOHTP25cNpRLeMcXjzgoJaSSQsY1ZOkwojVqyyYW3ufAXvg5fryd3Q47EefwmNiUJhlkX0tAEjpgjcVuvAhH8VnX/MNEZ5mzixj61qGH7VWOMcf3xk14wBH7oW3kZfmz8XA6xkd6XRhIt62FKXwzbDwZoPyWQXHyUEppcoPpsWlgO8pjCMegidyWOt/t1yiTrxHO5pF/D1WgfQ6u9VNA3kWB+1vxp9en8jKzECd1LU5Uu0IPRn3HvGTHLNoO0R00MtYdnpG7KuIPpik/jhRMx4ERi+s8kIIymcjzyPJy5ODaBB1m3uJHMyjodNevbsmstG7R1cgyJpUOE6JH9h57nkz1m7Y+UZurTLb/aekACy9X/7TIHyjAu//+NaJsZfOh8UvqdNQiyRycxnF1s2MYnw+/qB5nAszRCBtJRsfnHohoRgYn3OCw6YmkzVn7sxdYTbR6Vpl1Cjl3yJlbENGrVV4eD5aq22wEWRGx/f7CjfeIY9daJCKZPAZl4fA+6FDkYXAqLNR6mZB8YvR+oe5v+ibQZhbZ826uffTzcBzMxFz3cQOYOaMEtWnWp/mbUeWQ0f4derktZrrQX1YYIVRH+d/9OK8LIBveZP5aNv7at07Du+uku7HVjtCDEuFOgZVGWc+Fr0xoUZk2o7G4tfEFHKWSFEFwslz+wLjHRcDZHGuIqFZ5z2wIo+ymxYKTHtTYjL0Y+KyDUVIPDIBFQqzuMPMGMyTudGMDuoZjCSYLSTRxkM5KRPt0nNyW509C+iYkyymAx+KnTss1/WFEwwYiSJxBCpIfKeH/QxUtghNSRXaS77MdJlmfVlrI2C8jFRBBD9jMrLvvZY14zmiW76p1jz3kpbWUkjfUkyu0XnuSqkX/FuSuE96Ss1laWi2+74GL4+9414cijGSWIbKRC5xLrTJlxQSZxxlz83ZxcP0T4NwNG9KfaQILidjtvlS7H1uTOlmdXKqDmeOH7eC9lU5iRINYparI95xO7IcQNaN3XrwqiZMo7gTOHuS4jPQXB8SZfossKPHR9WTxF0WcRkudwhBgQ9pNfbDb8tNivYBPKFjB2NKS7F69cyrk9/+R65TxxrxOV09CqyBzMRHfEFCPnSEjlpPHxAHN0RoSwFCrFgi0urYQHA03WouTFhMx9YnL3kYPSOTZM6xmWk6+DxuKrmhygOCvbMmz/5CA3QrBLoF8VnJ3V4+9Z0Gg6gBsRAF34UBZp1Uosha1M3tJqzOBGknVAJG+qWG1w5KuV68kH7ci/3mIEeOV7L7aV6dZvW9n4MJyVKFMWhyJMNt40HqXLgqIs5W4lcL8vI4cmdYXaBNhFBzvw+dZlNROaANK0AqsA1TByJQKkRX5JIurcx4BoJBafTmNEGWHEjUy1M71GW4SzUi9tQ4XJe2g7Fq9rcOAqJje71q34YCzMAynutdvSsADNdAjsLWv1+Y30+8LoqaWoByWtjT4zjN2Lbjfw8oFIiEq5GtgtfKK/vF+lBjP8f8wC/AcMMdOLeW3ZHre5pz+ch2sShwhd0m7lH4R5FRXw7+8X9UBuXJDorC8Q2ALM1/8s0U9YhUQb0XFOa0xlJilrFeI/JIu3oSJOEp7pBLNO8Df02xrgu/0Cakik8wFEpqAQ2+CQx76Me3ibQYn/V+u5wGMaYn51HdoiYkOwKx62DR/dC/4VQuc85TzoisjhdIz58euIQ3JGTfQA+qpTFhc1KplcNZ7sCqMnlva+MCdfw1nM7pA1YYwwFs38PxVJ9AO48D9pErWgvD68AEQRhSnO4aajXFVpGg/tWjQiMsYJ042vTdn01kbNqTbN3yYTS8v1UKRT+t+fYIGXN8xTCpR+n2/FBict4jSZK5M5spTOwxLlwjlZUF9MgNQ9Wff4l7puYgarIUCQZa9EEjhEtnumkRgZ4UYdTmaidhxsU+Yepp4cXhfp3d0V1ZYqc646SKTJJHdH4nUdDb2bePcGcqVOCdGhq2zLE0Ag91cnsqnqtVrHOzk/9qVE6TCMWkafCqz3b8+aGySA77p5Z4UVszLzc9YZyc0RhOUVMooPttBa8OK3Yfu7KqXRI4kxUY7GglNF7t51p/46rAinTthGE9setjHlzK0N3ERFubXXLb+9hjCxAefBUUvG+6yhtWI8fCpvuMHDwBUI/r3QL3eVMFXlM2pFECnIAVzKu5rM3AAIdXoiMaFj0VKkf/EnSjiBIBJWjvFgPVJQ3j9fp4UXn84LPBwPy40dt8cZwzetRHLpZE33+/8jkq4FnjTzbXMKTdJm3+P3qhuavmdYTxEf8bNIWobgWzA5Ut26z3/Q6Tx6hjYugOOIlosZQI5sjvHjbzZUGnDc13e3loMaOOmqPFV3FUJK9KFOAeN5RF/kMFq5ziOK9ApXnAqyvjdpF93DkWe0jXVBeoCpGfDIEIOiaAavJsw5WVERJDnRYf1FEC5usa3UVGVdGfMkrjC7YjUxdso2avRSrd5mepY33BNWD2nkBkEoa1jSqMHUK1jcpwpIilJI3pg41jiVx1Mb0h46dgiT8OBQf3AKRG8a92HS3k7ehbnknGEGUxT4YGG3LED0Qxa+LztuDadoiHVnFOeE1lvW0azh8v6M+VRbvl1u/ympGeXvD1sL3CdPTO7bMyq93nHYtDgKh494CuXUVgX/EWcxJ8Pp5FejaVPeg3baiHt0rB1wIloSK1fLN4heCDuiSeOMo6pZJK1rgrk09RpthSIvFYP4kuEQ4dKBkwNqKSfE8GW0L66gGTHvALV75z0wyLTZpSSDBV3ixEjG9MFdB5VGyMnw/BkrN+7ZhqYGuqyMwLrfkiDgAc+TrY6+IlooVMv1zRGoeAhUnMb/KFg9GjT35Oa3eEmBgWhtufKYKEmqcAqQ/XLeD7gHScVw5oAK2bIOSUMXoGbJmNUO3tU8KA6v1VVeUjofZMtMnSdYddlsg0/VkO5PXMhdq9gPCZBL+bxpskokKj9mnyz0gRUQajwMq3H/ZjOW+TAPjdx/mV4PtgRIakQMLXB8GGCfjaVLgUPCLdPF3U23z7W9Hci/Fu7tVoSbZN10yGtTAkLRNvDykpSwnb3LnU1igxP+h5XC7BykTruLoekq4kd60iD22ukh+ESaxdBy29daSSPT5b6Dtpi94ppdw1WmGi0dIWu2gw8Dz+Z+SW+IeypF/rd7xfXb4or8U3n+t1s4ve0f4q9t1kXpl3YXVt7FjJpjAqFyKzHsypb3qY3wIkIzXWRwO8shmGG55QstVjWAG4vlymu3rh88+PITB7EM//sl2cbQzBanPgZxxjLzepggGB/ya7ZSyF7qKxz2B9uzpH0WIVhCwEK1BChA9k/e9LlZboRHp9SROruwP8XXVMiqNaVdQ7I9R0R8NNpOTu5ng2+/FSyHjRGrNTN/7Dz30kfpP2x1rIhZepKZBLy0kAtNIkG1umu/I++QqP/TTzVbWl2Gcyp/pRZDe3dJ8f6vyp3DZpP7Bsiip+M2X06o1YbKGu6fQM/mHfhyh5pB0ZQrUTnoBDi4Gihl6AH6jpAWLRtbW4p5TbHRIoyvRpxJNEIigkUxvaaYCdMSSoIMDEC2CEMuvaK45mE8649AGuHu/PawsnXlzymW9YVpz9M110ttCRYMjgNlET4cb+KvO29SDrOEhJH+Re2915FXSdLdxOgI8tiIYqC/PUuEwhl304pu2jo9IMxckv60wNuo3IKcpWUaHyBEwDkDk2uVb8dcHg8qK8EyB6hIV5InQYhGWG4F6C9bI51hAkxykj6V4fO4Wv5uEwQxl45wIXKOTKFszCAxiRFWBETLuvuMNCP9ZIkCIlgrRAPV7XwK6/A6v8jUH5rsoQf1p+8W+OE9UOoi4Tl7+UPABX9o8t+AF6u+Imwa63mu6cMiPXtzRlx1YxBOcOj/Ktf7vWMZFKERtSLLVvoyTs34auz+i8Kbw+HEJ8U7xT6bkY3UCiFNPedW+a9HN2US/XsrUggOzyHiRlA/s+4Jisg4deg0E1SDHKTH0EGhQy6Cs9rHdFZ5cNfprE70dHaj06UD/iFIgHhO8qQNT4akS9FBuPEkdpJvZAFhg4oDVjyWjWzpQ6aQOdUFb0ZD2Ngn7Qbz+Fb7lSF3ED8fjHgH1ZLnVFb6b2q0DBAe2zFm2tZzSg8NAQk2uWovJESISeyAmM/HfSmMwBR2uKoNwUhWwgn/9IYuttVXgubOKcfa9A5Kb3XUPmpt3OwUL8tb92+OPZB+4vrDq7sGaZ2qu9jvfWhM4HGOK2WwIQtrf+s7PYsgPbNMqugLhn9+ByML7A4cdpNQPK2Mue8khveeyOHFjayvE8Vd9ews+sfg0mS1Fxdywtyyoont2LDM0501gJGiO3uHoo0pCSIbn+cV9hyQ3vDlbx2LwGU8IatRthoxRapREBT3iaF+sAVisUSNsMrTWo/0Px2M2WbuA1c7CCbY5J5KzUxrXSIXc179IVJSsJ2PPuG4gOa6vk5OS8eW06C5IvYI63ocZk8KFEH4IlqKC1wctjwQdL3swGsx7WenXN7ew2SZGb0V+3wS4KRqKqjmkrqeeDE1WOolvODW2RGwKE3HVzE+BAKTaTWGTbW3oHjRnO0iRcBVF9VWTQIv448Z2pFH9zFrPDxE0wS7l/uwo72MqARDe3oCVzSGf2AYjCsrQjjHl+jGzP9YxRZYw6G1wjHdo70K4pma0slpV8+3Ynsg1xG7SOzpDJ+XkudoFmzO2ax4EBZZpAJVsz/zh4UqtxuRjbyhi+yh8UhGfaQGgAUz1pbmkUca00LOodI5wiy3bafxAbnpWONgD/38fsM5LFbCHZeTJMF0oivhHjNv9XtKIMDzW0r4/3Zy0aAdHaK3kerl3R1eE9EGlhufh2+BPFE0XZ5vcxSQzM8rCR5k3//yH39Y/3//yHg0DFety7503/P82dZ7hyR/E7z/7R6rfn/0NvmNkByRtAk3ZLXz2ZqF5vQ27blGWCR0dZuOlTq0iIE6qt1tLGBaryucGsFg2s9Yc4nJ175qNQtu24HVYe3XipQl4KMMVLisHdqEAdo3uJsrpmxHdQzg8L1W+olcPlBrLRP/Jc/Is6h/IW73Kn33+K8WFnBOM5iB/EEJkXau58FXLpNB64Urz7nfjraznv4bKcs/lyiJdKKOHfHOP6AvDZAV5+BEIIKnHCF42Vc5iDPXT2+W2sVN2NIQBaywZxow9RrTgKKhvKc6ar2zeTLxHyj8BrRCBYA3LpmFqN5UcYqMLf5rE191avbi6Uo+svweeBQDMfdh/6fjY7FycXNiOtgP4fv34HK41vwGA9pyF9jhBlhn8Zve1LTW9rWR7VeUfAD7NFlqdIsBPZRHW9Wy3PSZvz1J24x0Z+sbHHxdZQu8VKzje+F1N8bOYykp8I5jhS+A7vfTtG3mJl9GLMlSHMkHkFv0LQ5QjcaKmJUz0lGfXH8ZUz74WtjxUFQIzsTN4fKP8pzQ9dhqYT9a1UWU1Ns8id0syeAtOHJtOUTOtT3HXPJt36EIcjlsNP3gGblxjHKoFk83vkMrl8lDusw6NtjkIcGyjW3/8ErF1HtoBYNuuyeuItjHYzF9VpGmeWrrDzcuPYegBfs924Rl71+7KNUIaoK+JZCPl9CLHNp3d5s7osI5sZtD83qcuxOsd2+WecOz20LkegWZNsaClgNxSJNNMgpHASwhYyTMXpE5i7Rck3e67IQjtFWFKBL4mYAbpBd94jeSQbROZzIkKUPF9xoDY0ihd57257yZkI/ETGWc1FoBTAt8j9R3zhBzI2w+w6WCFsaKVveGt9WAx/V/uz9ws1mLeMdnCVMIeW66rvsAAAAAAAAAAAAAA=", "Bokser": "data:image/webp;base64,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", "Bujak": "data:image/webp;base64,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", "Buldożer": "data:image/webp;base64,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", "Młot": "data:image/webp;base64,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"};

  var ORIG_BANKNOT_ICO = typeof window.LC_BANKNOT_ICO === "string" ? window.LC_BANKNOT_ICO : "";
  var ORIG_COUNTER_ICO = {
    mech: (typeof window.LC_COUNTER_ICO === "object" && window.LC_COUNTER_ICO) ? window.LC_COUNTER_ICO.mech : "",
    elec: (typeof window.LC_COUNTER_ICO === "object" && window.LC_COUNTER_ICO) ? window.LC_COUNTER_ICO.elec : ""
  };

  /* Katalog 23 modeli automatów: pełne kafelki c_*.png + wbudowane pastelowe rysunki dla reszty maszyn */
  var CANDY_MACHINE_MAP = [
    { model: "Winner Time",       aliases: ["winner time"],                prefix: "WT-",   stem: "c_winnertime",    legacy: "winnertime1.png" },
    { model: "Spin Win",          aliases: ["spin win"],                   prefix: "SPW-",  stem: "c_spinwin",       legacy: "spinw1.png" },
    { model: "Lucky Star",        aliases: ["lucky star"],                 prefix: "LS-",   stem: "c_luckystar",     legacy: "luckystar1.png" },
    { model: "Sky Carnival",      aliases: ["sky carnival"],               prefix: "SC-",   stem: "c_skycarnival",   legacy: "skycarnival1.png" },
    { model: "Teddy2Go",          aliases: ["teddy2go", "teddy to go"],    prefix: "T2G-",  stem: "c_teddy2go",      legacy: "tedy1.png" },
    { model: "Cymbergaj mały",    aliases: ["cymbergaj mały", "cymbergaj maly"], prefix: "CYMM-", stem: "c_cymbergajmaly", legacy: "malycymber1.png" },
    { model: "Cymbergaj",         aliases: ["cymbergaj"],                  prefix: "CYM-",  stem: "c_cymbergaj",     legacy: "cymberduzy3.png" },
    { model: "Gift Wheel",        aliases: ["gift wheel"],                 prefix: "GW-",   stem: "c_giftwheel",     legacy: "gift1.png" },
    { model: "Pink Date",         aliases: ["pink date"],                  prefix: "PD-",   stem: "c_pinkdate",      legacy: "pink1.png" },
    { model: "Super Shop",        aliases: ["super shop"],                 prefix: "SS-",   stem: "c_supershop",     legacy: "supershop.png" },
    { model: "Hello Kitty łapka", aliases: ["hello kitty łapka", "hello kitty lapka", "hello kitty"], prefix: "HK-", stem: "c_hellokitty", legacy: "minilapka1.png" },
    { model: "Treasure Alliance", aliases: ["treasure alliance"],          prefix: "TA-",   stem: "c_treasure",      legacy: "tresure1.png" },
    { model: "Cute Party",        aliases: ["cute party"],                 prefix: "CP-",   stem: "c_cuteparty",     legacy: "cute1.png" },
    { model: "Fancy Toyland",     aliases: ["fancy toyland"],              prefix: "FT-",   stem: "c_fancytoyland",  legacy: "fancy1.png" },
    { model: "Happy Moment",      aliases: ["happy moment"],               prefix: "HM-",   stem: "c_happymoment",   legacy: "moment1.png" },
    { model: "Starry Destiny",    aliases: ["starry destiny"],             prefix: "SD-",   stem: "c_starrydestiny", legacy: "starry1.png" },
    { model: "Łapa duża",         aliases: ["łapa duża", "lapa duza"],     prefix: "LD-",   stem: "c_lapaduza",      legacy: "duzalapka1.png" },
    { model: "Lucky 7",           aliases: ["lucky 7"],                    prefix: "L7-",   stem: "c_lucky7",        legacy: "luckyseven1.png" },
    { model: "Zbijak",            aliases: ["zbijak"],                     prefix: "ZB-",   stem: "c_zbijak",        legacy: "zbijak1.png" },
    { model: "Bokser",            aliases: ["bokser"],                     prefix: "BOK-",  stem: "c_bokser",        legacy: "boxer3.png" },
    { model: "Buldożer",          aliases: ["buldożer", "buldozer"],       prefix: "BUL-",  stem: "c_buldozer",      legacy: "buldozer1.png" },
    { model: "Bujak",             aliases: ["bujak"],                      prefix: "B-",    stem: "c_bujak",         legacy: "bujak5.png" },
    { model: "Młot",              aliases: ["młot", "mlot"],               prefix: "MLT-",  stem: "c_mlot",          legacy: "mlot1.png" }
  ];

  var CANDY_PNG_GROUPS = [
    {
      title: "A. Górne logo, tło i ramki kafelków (7)",
      items: [
        { stem: "c_logo",             label: "Górne logo Lucky Cash" },
        { stem: "c_tlo",              label: "Tapeta / tekstura tła Candy" },
        { stem: "c_punkt",            label: "Tło karty punktu (Kino)" },
        { stem: "c_kafel_start",      label: "Tło kafelka: Wpisz start" },
        { stem: "c_kafel_odczytaj",   label: "Tło kafelka: Odczytaj" },
        { stem: "c_kafel_gotowe",     label: "Tło kafelka: Gotowe" },
        { stem: "c_kafel_zaznaczony", label: "Tło kafelka: Zaznaczony" }
      ]
    },
    {
      title: "B. Ikony statusów, Docka, góry i Ekranu 2 (19)",
      items: [
        { stem: "c_st_start",          label: "Status: Wpisz start" },
        { stem: "c_st_odczytaj",       label: "Status: Odczytaj" },
        { stem: "c_st_gotowe",         label: "Status: Gotowe" },
        { stem: "c_dock_serwis",       label: "Dock: Nagrody i serwis" },
        { stem: "c_dock_zarzadzaj",    label: "Dock: Zarządzaj" },
        { stem: "c_dock_podsumowanie", label: "Dock: Podsumowanie" },
        { stem: "c_hdr_styl",          label: "Góra: Przełącznik wzoru" },
        { stem: "c_hdr_cofnij",        label: "Góra: Cofnij 1,5 s" },
        { stem: "c_hdr_kopia",         label: "Góra: Kopia CSV/JSON" },
        { stem: "c_hdr_folder",        label: "Góra: Folder" },
        { stem: "c_hdr_dzwiek_on",     label: "Góra: Dźwięk WŁ" },
        { stem: "c_hdr_dzwiek_off",    label: "Góra: Dźwięk WYŁ" },
        { stem: "c_hdr_ustawienia",    label: "Góra: Ustawienia (⚙)" },
        { stem: "c_ico_gotowka",       label: "Ekran 2: Gotówka" },
        { stem: "c_ico_nagrody",       label: "Ekran 2: Nagrody" },
        { stem: "c_ico_karta",         label: "Ekran 2: Karta Nayax" },
        { stem: "c_ico_banknot",       label: "Ekran 2: Banknoty" },
        { stem: "c_ico_mech",          label: "Ekran 2: Licznik mech." },
        { stem: "c_ico_elek",          label: "Ekran 2: Licznik elek." }
      ]
    },
    {
      title: "C. 23 pełne kafelki modeli automatów 540x460 (23)",
      items: CANDY_MACHINE_MAP.slice().sort(function (a, b) {
        return a.model.localeCompare(b.model, "pl");
      }).map(function (m) {
        return { stem: m.stem, label: m.model };
      })
    }
  ];

  var CANDY_SLOTS_DEF = [
    { id: "default", label: "Domyślny", suffix: ""  },
    { id: "candy1",  label: "Candy 1",  suffix: "1" },
    { id: "candy2",  label: "Candy 2",  suffix: "2" },
    { id: "candy3",  label: "Candy 3",  suffix: "3" },
    { id: "candy4",  label: "Candy 4",  suffix: "4" },
    { id: "candy5",  label: "Candy 5",  suffix: "5" }
  ];

  function defaultCandyCfg() {
    return {
      logoPos: "header",
      logoScale: 100,
      fullTileScale: 105,
      snOffsetY: 8,
      snOffsetX: 0,
      snPillTheme: "glass",
      topBadgeMode: "smart",
      dimDone: true,
      goldGlowPct: 100,
      machIcoPx: 66,
      btnIcoScale: 100,
      colorMode: "mix",
      bgMode: "cover",
      baseTint: "#ffe1ee"
    };
  }

  var activeSkin = "iosbank";
  try {
    var savedSkin = localStorage.getItem(SKIN_STORAGE_KEY);
    if (savedSkin === "iosbank" || savedSkin === "candy" || savedSkin === "dark") {
      activeSkin = savedSkin;
    }
  } catch (e) {}

  var savedCandySlots = {};
  var activeCandySlotId = "default";
  try {
    var rawSlots = localStorage.getItem(CANDY_SLOTS_KEY);
    if (rawSlots) savedCandySlots = JSON.parse(rawSlots) || {};
    var rawAct = localStorage.getItem(CANDY_ACTIVE_SLOT_KEY);
    if (rawAct && CANDY_SLOTS_DEF.some(function (s) { return s.id === rawAct; })) {
      activeCandySlotId = rawAct;
    }
  } catch (e) {}

  if (!savedCandySlots.default) {
    var initDef = defaultCandyCfg();
    try {
      var legacyCm = localStorage.getItem("lc_candy_color_mode_v1");
      if (legacyCm === "status" || legacyCm === "mix") initDef.colorMode = legacyCm;
    } catch (e) {}
    savedCandySlots.default = initDef;
  }

  var previewCandySlotId = activeCandySlotId;
  var candyCfg = Object.assign(defaultCandyCfg(), savedCandySlots[previewCandySlotId] || {});
  var candyDirty = false;
  var candyStudioExpanded = false;
  var candyFilesListOpen = false;
  var isInjectingSelects = false;

  var CANDY_GH_RESOLVED = {};
  var CANDY_LOCAL_TEST = {};
  var candyProbeRanOnce = false;
  var candyIdb = null;

  function buildFallbackCandySvgUri(entry) {
    var code = String((entry && entry.prefix) || "LC").replace(/-$/, "");
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#FFF1F8"/><stop offset="55%" stop-color="#F9A8D4"/><stop offset="100%" stop-color="#C084FC"/></linearGradient></defs>' +
      '<rect x="12" y="12" width="72" height="72" rx="22" fill="url(#g)" stroke="#FFFFFF" stroke-width="4"/>' +
      '<text x="48" y="55" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="22" fill="#3B1D54">' + code + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function getCandySlotMeta(slotId) {
    for (var i = 0; i < CANDY_SLOTS_DEF.length; i++) {
      if (CANDY_SLOTS_DEF[i].id === slotId) return CANDY_SLOTS_DEF[i];
    }
    return CANDY_SLOTS_DEF[0];
  }

  function hexToRgb(hex) {
    var c = String(hex || "#ffe1ee").replace("#", "").trim();
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var n = parseInt(c, 16);
    if (!Number.isFinite(n)) return { r: 255, g: 225, b: 238 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function mixHexSimple(h1, h2, t) {
    var a = hexToRgb(h1), b = hexToRgb(h2);
    var cl = function (v) { return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"); };
    return "#" + cl(a.r + (b.r - a.r) * t) + cl(a.g + (b.g - a.g) * t) + cl(a.b + (b.b - a.b) * t);
  }

  function openCandyTestIdb(cb) {
    if (candyIdb) { cb(candyIdb); return; }
    if (typeof indexedDB === "undefined") { cb(null); return; }
    try {
      var req = indexedDB.open(CANDY_IDB_NAME, 1);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains(CANDY_IDB_STORE)) {
          db.createObjectStore(CANDY_IDB_STORE, { keyPath: "name" });
        }
      };
      req.onsuccess = function (ev) { candyIdb = ev.target.result; cb(candyIdb); };
      req.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }

  function loadCandyLocalTestsFromIdb() {
    openCandyTestIdb(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction(CANDY_IDB_STORE, "readonly");
        var req = tx.objectStore(CANDY_IDB_STORE).getAll();
        req.onsuccess = function (ev) {
          var rows = (ev && ev.target && ev.target.result) || [];
          rows.forEach(function (r) {
            if (r && r.name && r.dataUri) CANDY_LOCAL_TEST[r.name.toLowerCase()] = r.dataUri;
          });
          if (rows.length) {
            applyCandyPngAssetsToDom();
            renderCandyStudioCardUi();
          }
        };
      } catch (e) {}
    });
  }

  function clearAllCandyLocalTests() {
    CANDY_LOCAL_TEST = {};
    openCandyTestIdb(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction(CANDY_IDB_STORE, "readwrite");
        tx.objectStore(CANDY_IDB_STORE).clear();
      } catch (e) {}
    });
    applyCandyPngAssetsToDom();
    renderCandyStudioCardUi();
  }

  function getAllCandyStems() {
    var list = [];
    CANDY_PNG_GROUPS.forEach(function (g) {
      g.items.forEach(function (it) { list.push(it.stem); });
    });
    return list;
  }

  function buildCandidatesForStem(stem, suffix) {
    var arr = [];
    if (suffix) {
      arr.push(stem + suffix + ".png", stem + suffix + ".PNG");
    }
    arr.push(stem + ".png", stem + ".PNG");
    return arr;
  }

  function getResolvedCandyAsset(stem) {
    var suf = getCandySlotMeta(previewCandySlotId).suffix;
    if (suf) {
      var numName = (stem + suf + ".png").toLowerCase();
      if (CANDY_LOCAL_TEST[numName]) {
        return { ok: true, source: "local", url: CANDY_LOCAL_TEST[numName], file: numName };
      }
    }
    var baseName = (stem + ".png").toLowerCase();
    if (CANDY_LOCAL_TEST[baseName]) {
      return { ok: true, source: "local", url: CANDY_LOCAL_TEST[baseName], file: baseName };
    }
    var ghEntry = CANDY_GH_RESOLVED[stem + "|" + suf];
    if (ghEntry && ghEntry.status === "ok" && ghEntry.url) {
      return { ok: true, source: "github", url: ghEntry.url, file: ghEntry.file };
    }
    return { ok: false, source: "fallback", url: "", file: suf ? (stem + suf + ".png") : (stem + ".png") };
  }

  var probeRenderTimer = null;
  function schedulePostProbeRefresh() {
    clearTimeout(probeRenderTimer);
    probeRenderTimer = setTimeout(function () {
      applyCandyPngAssetsToDom();
      renderCandyStudioCardUi();
    }, 65);
  }

  function probeSingleStem(stem, suffix, bustTag) {
    var key = stem + "|" + suffix;
    var chain = buildCandidatesForStem(stem, suffix);
    CANDY_GH_RESOLVED[key] = { status: "loading", url: "", file: chain[0] };

    function tryIdx(idx) {
      if (idx >= chain.length) {
        CANDY_GH_RESOLVED[key] = { status: "miss", url: "", file: chain[0] };
        schedulePostProbeRefresh();
        return;
      }
      var cand = chain[idx];
      var isFileProto = (typeof location !== "undefined" && location.protocol === "file:");
      var url = "./" + cand + (!isFileProto && bustTag ? ("?" + bustTag) : "");
      var im = new Image();
      im.onload = function () {
        if (im.naturalWidth > 0) {
          CANDY_GH_RESOLVED[key] = { status: "ok", url: url, file: cand };
          schedulePostProbeRefresh();
        } else {
          tryIdx(idx + 1);
        }
      };
      im.onerror = function () {
        tryIdx(idx + 1);
      };
      im.src = url;
    }
    tryIdx(0);
  }

  function probeAllCandyGithubPngs(forceReload) {
    candyProbeRanOnce = true;
    var suf = getCandySlotMeta(previewCandySlotId).suffix;
    var bust = forceReload ? ("t=" + Date.now()) : "";
    var stems = getAllCandyStems();
    stems.forEach(function (stem) {
      var key = stem + "|" + suf;
      if (!forceReload && CANDY_GH_RESOLVED[key] && (CANDY_GH_RESOLVED[key].status === "ok" || CANDY_GH_RESOLVED[key].status === "loading")) {
        return;
      }
      probeSingleStem(stem, suf, bust);
    });
    renderCandyStudioCardUi();
  }

  function resolveMachineSpecEntry(tile) {
    var nameEl = tile.querySelector(".mt-name");
    var snEl = tile.querySelector(".mt-sn");
    var rawName = String(nameEl ? nameEl.textContent : "").trim();
    var cleanName = rawName.replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase();
    var rawSn = String(snEl ? snEl.textContent : "").replace(/^SN:\s*/i, "").trim().toUpperCase();

    var i, j;
    for (i = 0; i < CANDY_MACHINE_MAP.length; i++) {
      var m = CANDY_MACHINE_MAP[i];
      if (m.model.toLowerCase() === cleanName) return m;
      if (m.aliases) {
        for (j = 0; j < m.aliases.length; j++) {
          if (m.aliases[j] === cleanName) return m;
        }
      }
    }
    if (rawSn) {
      var byPrefix = CANDY_MACHINE_MAP.slice().sort(function (a, b) {
        return b.prefix.length - a.prefix.length;
      });
      for (i = 0; i < byPrefix.length; i++) {
        if (rawSn.indexOf(byPrefix[i].prefix) === 0) return byPrefix[i];
      }
    }
    for (i = 0; i < CANDY_MACHINE_MAP.length; i++) {
      if (cleanName && cleanName.indexOf(CANDY_MACHINE_MAP[i].model.toLowerCase()) === 0) {
        return CANDY_MACHINE_MAP[i];
      }
    }
    return CANDY_MACHINE_MAP[1];
  }

  function resolveTileVisualInfo(tile) {
    var entry = resolveMachineSpecEntry(tile);
    var res = getResolvedCandyAsset(entry.stem);
    if (res.ok && res.url) {
      return {
        isFullPng: true,
        src: res.url,
        fallbackSvg: buildFallbackCandySvgUri(entry)
      };
    }
    if (CANDY_WEBP_23 && CANDY_WEBP_23[entry.model]) {
      return {
        isFullPng: false,
        src: CANDY_WEBP_23[entry.model],
        fallbackSvg: buildFallbackCandySvgUri(entry)
      };
    }
    return {
      isFullPng: false,
      src: (CANDY_WEBP_23 && CANDY_WEBP_23["Spin Win"]) || buildFallbackCandySvgUri(entry),
      fallbackSvg: buildFallbackCandySvgUri(entry)
    };
  }

  function syncScreen2CandyIcons() {
    var isCandy = (activeSkin === "candy");
    var resBn = getResolvedCandyAsset("c_ico_banknot");
    var resMech = getResolvedCandyAsset("c_ico_mech");
    var resElek = getResolvedCandyAsset("c_ico_elek");

    if (typeof window.LC_BANKNOT_ICO !== "undefined" && ORIG_BANKNOT_ICO) {
      window.LC_BANKNOT_ICO = (isCandy && resBn.ok) ? resBn.url : ORIG_BANKNOT_ICO;
    }
    if (typeof window.LC_COUNTER_ICO === "object" && window.LC_COUNTER_ICO) {
      if (ORIG_COUNTER_ICO.mech) window.LC_COUNTER_ICO.mech = (isCandy && resMech.ok) ? resMech.url : ORIG_COUNTER_ICO.mech;
      if (ORIG_COUNTER_ICO.elec) window.LC_COUNTER_ICO.elec = (isCandy && resElek.ok) ? resElek.url : ORIG_COUNTER_ICO.elec;
    }

    var entryRoot = document.getElementById("entryRoot");
    if (!entryRoot) return;

    var mapIco = {
      dolar: { res: getResolvedCandyAsset("c_ico_gotowka"), orig: "./dolar.png" },
      gift:  { res: getResolvedCandyAsset("c_ico_nagrody"), orig: "./gift.png" },
      karta: { res: getResolvedCandyAsset("c_ico_karta"),   orig: "./karta.png?v=2" }
    };

    entryRoot.querySelectorAll("img[data-lc-ico]").forEach(function (img) {
      var k = img.getAttribute("data-lc-ico");
      var cfg = mapIco[k];
      if (!cfg) return;
      var box = img.closest(".ico-box");
      if (isCandy && cfg.res.ok) {
        if (img.getAttribute("src") !== cfg.res.url) img.setAttribute("src", cfg.res.url);
        img.classList.add("is-candy-custom-ico");
        if (box) box.classList.add("has-candy-custom-ico");
      } else if (img.classList.contains("is-candy-custom-ico")) {
        img.classList.remove("is-candy-custom-ico");
        if (box) box.classList.remove("has-candy-custom-ico");
        img.setAttribute("src", cfg.orig);
      }
    });

    entryRoot.querySelectorAll("img.hdr-icon--banknot").forEach(function (img) {
      var target = (isCandy && resBn.ok) ? resBn.url : ORIG_BANKNOT_ICO;
      if (target && img.getAttribute("src") !== target) img.setAttribute("src", target);
      img.classList.toggle("is-candy-custom-ico", Boolean(isCandy && resBn.ok));
    });

    entryRoot.querySelectorAll('[data-pick$=":mech"] img.conflict-ico').forEach(function (img) {
      var target = (isCandy && resMech.ok) ? resMech.url : ORIG_COUNTER_ICO.mech;
      if (target && img.getAttribute("src") !== target) img.setAttribute("src", target);
    });
    entryRoot.querySelectorAll('[data-pick$=":elec"] img.conflict-ico').forEach(function (img) {
      var target = (isCandy && resElek.ok) ? resElek.url : ORIG_COUNTER_ICO.elec;
      if (target && img.getAttribute("src") !== target) img.setAttribute("src", target);
    });
  }

  function applyCandyPngAssetsToDom() {
    var b = document.body;
    var bs = b.style;
    var isCandy = (activeSkin === "candy");

    var tint = candyCfg.baseTint || "#ffe1ee";
    var fullScaleNum = Math.max(90, Math.min(125, Number(candyCfg.fullTileScale) || 105));
    var snBottomNum = Math.max(0, Math.min(30, Number.isFinite(Number(candyCfg.snOffsetY)) ? Number(candyCfg.snOffsetY) : 8));
    var snOxNum = Math.max(-30, Math.min(30, Number.isFinite(Number(candyCfg.snOffsetX)) ? Number(candyCfg.snOffsetX) : 0));
    var glowPct = Math.max(40, Math.min(160, Number(candyCfg.goldGlowPct) || 100));

    bs.setProperty("--candy-logo-scale", (Math.max(60, Math.min(180, Number(candyCfg.logoScale) || 100)) / 100).toFixed(3));
    bs.setProperty("--candy-full-tile-scale", (fullScaleNum / 100).toFixed(3));
    bs.setProperty("--candy-sn-bottom", snBottomNum + "px");
    bs.setProperty("--candy-sn-ox", snOxNum + "px");
    bs.setProperty("--candy-gold-r1", (5.5 * glowPct / 100).toFixed(2) + "px");
    bs.setProperty("--candy-gold-r2", (12.5 * glowPct / 100).toFixed(2) + "px");
    bs.setProperty("--candy-mach-ico-px", Math.max(44, Math.min(96, Number(candyCfg.machIcoPx) || 66)) + "px");
    bs.setProperty("--candy-btn-ico-scale", (Math.max(75, Math.min(150, Number(candyCfg.btnIcoScale) || 100)) / 100).toFixed(3));
    bs.setProperty("--candy-bg-tint-top", tint);
    bs.setProperty("--candy-bg-tint-mid", mixHexSimple(tint, "#f8e8ff", 0.45));
    bs.setProperty("--candy-bg-tint-bot", mixHexSimple(tint, "#f3dff4", 0.50));

    b.classList.toggle("candy-sn-dark", Boolean(isCandy && candyCfg.snPillTheme === "dark"));
    b.classList.toggle("candy-dim-done", Boolean(isCandy && candyCfg.dimDone !== false));
    b.classList.toggle("candy-badge-all", Boolean(isCandy && candyCfg.topBadgeMode === "all"));
    b.classList.toggle("candy-badge-off", Boolean(isCandy && candyCfg.topBadgeMode === "off"));

    var cssUrl = function (u) { return 'url("' + String(u || "").replace(/"/g, "%22") + '")'; };

    var logoRes = getResolvedCandyAsset("c_logo");
    var hdrLogoImg = document.getElementById("candyHdrLogoImg");
    var banLogoImg = document.getElementById("candyBannerLogoImg");
    if (isCandy && logoRes.ok) {
      if (hdrLogoImg && hdrLogoImg.getAttribute("src") !== logoRes.url) hdrLogoImg.setAttribute("src", logoRes.url);
      if (banLogoImg && banLogoImg.getAttribute("src") !== logoRes.url) banLogoImg.setAttribute("src", logoRes.url);
      b.classList.toggle("has-candy-logo-hdr", candyCfg.logoPos !== "banner");
      b.classList.toggle("has-candy-logo-banner", candyCfg.logoPos === "banner");
    } else {
      b.classList.remove("has-candy-logo-hdr", "has-candy-logo-banner");
    }

    var bgRes = getResolvedCandyAsset("c_tlo");
    var useBgPng = Boolean(isCandy && bgRes.ok && candyCfg.bgMode !== "gradient");
    b.classList.toggle("has-candy-bg-png", useBgPng);
    if (useBgPng) {
      bs.setProperty("--candy-bg-custom-img", cssUrl(bgRes.url));
      bs.setProperty("--candy-bg-custom-size", candyCfg.bgMode === "tile" ? "210px auto" : "cover");
      bs.setProperty("--candy-bg-custom-rep", candyCfg.bgMode === "tile" ? "repeat" : "no-repeat");
    }

    var pktRes = getResolvedCandyAsset("c_punkt");
    b.classList.toggle("has-candy-punkt-png", Boolean(isCandy && pktRes.ok));
    if (isCandy && pktRes.ok) bs.setProperty("--candy-punkt-bg-img", cssUrl(pktRes.url));

    var kfMap = [
      { cls: "has-kafel-start", prop: "--candy-tile-start-bg", stem: "c_kafel_start" },
      { cls: "has-kafel-read",  prop: "--candy-tile-read-bg",  stem: "c_kafel_odczytaj" },
      { cls: "has-kafel-done",  prop: "--candy-tile-done-bg",  stem: "c_kafel_gotowe" },
      { cls: "has-kafel-sel",   prop: "--candy-tile-sel-bg",   stem: "c_kafel_zaznaczony" }
    ];
    kfMap.forEach(function (kf) {
      var r = getResolvedCandyAsset(kf.stem);
      b.classList.toggle(kf.cls, Boolean(isCandy && r.ok));
      if (isCandy && r.ok) bs.setProperty(kf.prop, cssUrl(r.url));
    });

    var bindBtnPng = function (btnEl, imgSelector, stem, activeClass) {
      if (!btnEl) return;
      var r = getResolvedCandyAsset(stem);
      var im = btnEl.querySelector(imgSelector);
      if (isCandy && r.ok && im) {
        if (im.getAttribute("src") !== r.url) im.setAttribute("src", r.url);
        btnEl.classList.add(activeClass || "has-candy-png");
      } else {
        btnEl.classList.remove(activeClass || "has-candy-png");
      }
    };

    bindBtnPng(document.querySelector('#statusStrip .st-chip[data-filter="to_init"]'),   ".candy-st-png-ico", "c_st_start");
    bindBtnPng(document.querySelector('#statusStrip .st-chip[data-filter="to_read"]'),   ".candy-st-png-ico", "c_st_odczytaj");
    bindBtnPng(document.querySelector('#statusStrip .st-chip[data-filter="read_done"]'), ".candy-st-png-ico", "c_st_gotowe");

    bindBtnPng(document.getElementById("launchServiceBtn"), ".candy-dock-png-ico", "c_dock_serwis");
    bindBtnPng(document.getElementById("openManageBtn"),    ".candy-dock-png-ico", "c_dock_zarzadzaj");
    bindBtnPng(document.getElementById("openSettleBtn"),    ".candy-dock-png-ico", "c_dock_podsumowanie");

    bindBtnPng(document.getElementById("headerCandyToggleBtn"), ".candy-hdr-png-ico", "c_hdr_styl");
    bindBtnPng(document.getElementById("headerUndoBtn"),        ".candy-hdr-png-ico", "c_hdr_cofnij");
    bindBtnPng(document.getElementById("headerBackupBtn"),      ".candy-hdr-png-ico", "c_hdr_kopia");
    bindBtnPng(document.getElementById("headerSvgFolderBtn"),   ".candy-hdr-png-ico", "c_hdr_folder");
    bindBtnPng(document.getElementById("togglePrefsBtn"),       ".candy-hdr-png-ico", "c_hdr_ustawienia");

    var sndBtn = document.getElementById("headerSoundBtn");
    bindBtnPng(sndBtn, ".candy-snd-png-on",  "c_hdr_dzwiek_on",  "has-candy-png-on");
    bindBtnPng(sndBtn, ".candy-snd-png-off", "c_hdr_dzwiek_off", "has-candy-png-off");

    decorateActiveSkinTiles();
    syncScreen2CandyIcons();
  }

  function setActiveSkin(nextSkin, quiet) {
    if (nextSkin !== "iosbank" && nextSkin !== "candy" && nextSkin !== "dark") {
      nextSkin = "iosbank";
    }
    activeSkin = nextSkin;
    try {
      localStorage.setItem(SKIN_STORAGE_KEY, activeSkin);
      localStorage.setItem("lc_candy_mode_active_v1", activeSkin === "candy" ? "1" : "0");
    } catch (e) {}

    if (activeSkin === "candy" && !candyProbeRanOnce) {
      probeAllCandyGithubPngs(false);
    }

    applySkinModeDom();

    var api = window.__lcStudioApi;
    if (!quiet && api) {
      if (api.playClick) api.playClick(205);
      if (api.showToast) {
        var labels = {
          iosbank: "Wzór: Bankowy iOS (Biały)",
          candy:   "🍬 Wzór: Candy 3D (Pełne kafelki PNG)",
          dark:    "🌙 Wzór: Tytan Dark"
        };
        api.showToast(labels[activeSkin]);
      }
    }
  }

  function cycleSkinMode() {
    var order = ["iosbank", "candy", "dark"];
    var idx = order.indexOf(activeSkin);
    setActiveSkin(order[(idx + 1) % order.length], false);
  }

  function selectCandySlot(slotId, forceGh) {
    var meta = getCandySlotMeta(slotId);
    previewCandySlotId = meta.id;
    if (savedCandySlots[meta.id]) {
      candyCfg = Object.assign(defaultCandyCfg(), savedCandySlots[meta.id]);
      activeCandySlotId = meta.id;
      candyDirty = false;
      try { localStorage.setItem(CANDY_ACTIVE_SLOT_KEY, activeCandySlotId); } catch (e) {}
    } else {
      candyDirty = true;
    }
    if (activeSkin !== "candy") {
      setActiveSkin("candy", true);
    }
    probeAllCandyGithubPngs(Boolean(forceGh));
    applyCandyPngAssetsToDom();
    renderCandyStudioCardUi();
    var api = window.__lcStudioApi;
    if (api && api.showToast) {
      api.showToast("🍬 " + meta.label + (meta.suffix ? (" — sprawdzam c_*" + meta.suffix + ".png na GitHubie") : " — zestaw c_*.png"));
    }
  }

  function saveCurrentCandySlot() {
    var meta = getCandySlotMeta(previewCandySlotId);
    savedCandySlots[meta.id] = Object.assign({}, candyCfg);
    activeCandySlotId = meta.id;
    candyDirty = false;
    try {
      localStorage.setItem(CANDY_SLOTS_KEY, JSON.stringify(savedCandySlots));
      localStorage.setItem(CANDY_ACTIVE_SLOT_KEY, activeCandySlotId);
      localStorage.setItem("lc_candy_color_mode_v1", candyCfg.colorMode);
    } catch (e) {}
    renderCandyStudioCardUi();
    var api = window.__lcStudioApi;
    if (api) {
      if (api.playClick) api.playClick(220);
      if (api.showToast) api.showToast("✓ Zapisano ustawienia Candy: " + meta.label);
    }
  }

  function revertCurrentCandySlot() {
    var meta = getCandySlotMeta(activeCandySlotId);
    previewCandySlotId = meta.id;
    candyCfg = Object.assign(defaultCandyCfg(), savedCandySlots[meta.id] || {});
    candyDirty = false;
    probeAllCandyGithubPngs(false);
    applyCandyPngAssetsToDom();
    renderCandyStudioCardUi();
    var api = window.__lcStudioApi;
    if (api) {
      if (api.playClick) api.playClick(175);
      if (api.showToast) api.showToast("↺ Przywrócono zapisany: " + meta.label);
    }
  }

  function copyFilenameToClipboard(txt, msg) {
    var api = window.__lcStudioApi;
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        if (api && api.showToast) api.showToast(msg || ("✓ Skopiowano: " + txt));
      }).catch(function () {});
    } else {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      if (api && api.showToast) api.showToast(msg || ("✓ Skopiowano: " + txt));
    }
  }

  function importLocalTestCandyPngs(fileList) {
    if (!fileList || !fileList.length) return;
    var api = window.__lcStudioApi;
    var files = Array.from(fileList).filter(function (f) {
      return /\.png$/i.test(f.name || "") || String(f.type || "").indexOf("png") !== -1;
    });
    if (!files.length) {
      if (api && api.showToast) api.showToast("⚠ Wybierz pliki PNG (np. c_treasure.png)");
      return;
    }
    var done = 0;
    files.forEach(function (file) {
      var rdr = new FileReader();
      rdr.onload = function (ev) {
        var uri = String((ev && ev.target && ev.target.result) || "");
        var clean = String(file.name || "").trim().toLowerCase();
        if (uri && clean) {
          CANDY_LOCAL_TEST[clean] = uri;
          openCandyTestIdb(function (db) {
            if (!db) return;
            try {
              var tx = db.transaction(CANDY_IDB_STORE, "readwrite");
              tx.objectStore(CANDY_IDB_STORE).put({ name: clean, dataUri: uri });
            } catch (e) {}
          });
        }
        done++;
        if (done >= files.length) {
          if (activeSkin !== "candy") setActiveSkin("candy", true);
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
          if (api) {
            if (api.playClick) api.playClick(220);
            if (api.showToast) api.showToast("✓ Wczytano testowo " + files.length + " PNG (pełny wymiar kafelka)");
          }
        }
      };
      rdr.readAsDataURL(file);
    });
  }

  function renderCandyStudioCardUi() {
    var card = document.getElementById("lcCandyPngStudioCard");
    if (!card) return;

    var isExpanded = (activeSkin === "candy") || candyStudioExpanded;
    var bodyEl = document.getElementById("cpsBodyWrap");
    var expBtn = document.getElementById("cpsExpandBtn");
    if (bodyEl) bodyEl.classList.toggle("hidden", !isExpanded);
    if (expBtn) {
      expBtn.classList.toggle("hidden", activeSkin === "candy");
      expBtn.textContent = isExpanded ? "Zwiń ▴" : "Otwórz ▾";
    }

    card.classList.toggle("is-dirty", Boolean(candyDirty));
    var meta = getCandySlotMeta(previewCandySlotId);

    var slotsGrid = document.getElementById("cpsSlotsGrid");
    if (slotsGrid) {
      slotsGrid.innerHTML = CANDY_SLOTS_DEF.map(function (s) {
        var sv = savedCandySlots[s.id];
        var isAct = (s.id === previewCandySlotId);
        var isSavedAct = (s.id === activeCandySlotId && !candyDirty);
        var dotCol = isAct ? (candyCfg.baseTint || "#ffe1ee") : ((sv && sv.baseTint) || "#ffe1ee");
        return '<button type="button" class="cps-slot-btn' + (isAct ? " is-active" : "") + '" data-cps-slot="' + s.id + '">' +
          '<span class="cps-slot-dot" style="background:' + dotCol + ';"></span>' +
          '<span>' + s.label + (isSavedAct ? " ✓" : "") + '</span>' +
        '</button>';
      }).join("");

      slotsGrid.querySelectorAll("[data-cps-slot]").forEach(function (b) {
        b.addEventListener("click", function () {
          var api = window.__lcStudioApi;
          if (api && api.playClick) api.playClick(195);
          selectCandySlot(b.getAttribute("data-cps-slot"), true);
        });
      });
    }

    document.querySelectorAll("#cpsSnPillSeg button").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-snpill") === (candyCfg.snPillTheme || "glass"));
    });
    document.querySelectorAll("#cpsTopBadgeSeg button").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-tbadge") === (candyCfg.topBadgeMode || "smart"));
    });
    document.querySelectorAll("#cpsDimDoneSeg button").forEach(function (b) {
      var curDim = candyCfg.dimDone !== false ? "on" : "off";
      b.classList.toggle("is-on", b.getAttribute("data-dimdone") === curDim);
    });
    document.querySelectorAll("#cpsLogoPosSeg button").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-lpos") === (candyCfg.logoPos || "header"));
    });
    document.querySelectorAll("#cpsColorModeSeg button").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-cm") === (candyCfg.colorMode || "mix"));
    });
    document.querySelectorAll("#cpsBgModeSeg button").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-bgm") === (candyCfg.bgMode || "cover"));
    });

    var tintInp = document.getElementById("cpsBaseTintInput");
    if (tintInp && document.activeElement !== tintInp) tintInp.value = candyCfg.baseTint || "#ffe1ee";

    var setSl = function (sId, vId, val, unit) {
      var s = document.getElementById(sId), v = document.getElementById(vId);
      if (s && document.activeElement !== s) s.value = String(val);
      if (v) v.textContent = val + unit;
    };
    setSl("cpsSlFullTileScale", "cpsValFullTileScale", Number(candyCfg.fullTileScale) || 105, "%");
    setSl("cpsSlSnY",           "cpsValSnY",           Number.isFinite(Number(candyCfg.snOffsetY)) ? Number(candyCfg.snOffsetY) : 8, " px");
    setSl("cpsSlSnX",           "cpsValSnX",           Number.isFinite(Number(candyCfg.snOffsetX)) ? Number(candyCfg.snOffsetX) : 0, " px");
    setSl("cpsSlGoldGlow",      "cpsValGoldGlow",      Number(candyCfg.goldGlowPct) || 100, "%");
    setSl("cpsSlLogoScale",     "cpsValLogoScale",     candyCfg.logoScale, "%");
    setSl("cpsSlMachPx",        "cpsValMachPx",        candyCfg.machIcoPx, " px");
    setSl("cpsSlBtnScale",      "cpsValBtnScale",      candyCfg.btnIcoScale, "%");

    var stems = getAllCandyStems();
    var ghCount = 0, locCount = 0;
    stems.forEach(function (st) {
      var r = getResolvedCandyAsset(st);
      if (r.ok && r.source === "github") ghCount++;
      else if (r.ok && r.source === "local") locCount++;
    });

    var stTxt = document.getElementById("cpsStatusSummaryTxt");
    if (stTxt) {
      var sufLbl = meta.suffix ? ("c_*" + meta.suffix + ".png") : "c_*.png";
      stTxt.textContent = "GitHub (" + sufLbl + "): " + ghCount + " / " + stems.length + " aktywne" + (locCount ? (" • Test lokalny: " + locCount) : "");
    }

    var clrTestBtn = document.getElementById("cpsClearLocalTestsBtn");
    if (clrTestBtn) clrTestBtn.classList.toggle("hidden", Object.keys(CANDY_LOCAL_TEST).length === 0);

    var listToggle = document.getElementById("cpsToggleFilesListBtn");
    var listPanel = document.getElementById("cpsFilesListPanel");
    if (listToggle) {
      listToggle.textContent = candyFilesListOpen
        ? "📋 Ukryj listę nazw plików PNG (49) ▴"
        : "📋 Lista nazw 49 plików PNG na GitHuba (dotknij, aby skopiować) ▾";
    }
    if (listPanel) {
      listPanel.classList.toggle("hidden", !candyFilesListOpen);
      if (candyFilesListOpen) {
        var suf = meta.suffix;
        var html = '<button type="button" class="cps-mini-btn cps-mini-btn--test" id="cpsCopyAllNamesBtn" style="width:100%;height:30px;">📋 Kopiuj pełną listę wszystkich 49 nazw PNG</button>';
        CANDY_PNG_GROUPS.forEach(function (grp) {
          html += '<div class="cps-files-grp-lbl">' + grp.title + '</div><div class="cps-pills-grid">';
          grp.items.forEach(function (it) {
            var targetFn = it.stem + (suf || "") + ".png";
            var r = getResolvedCandyAsset(it.stem);
            var cls = r.ok ? (r.source === "local" ? " is-loc-ok" : " is-gh-ok") : "";
            var mark = r.ok ? (r.source === "local" ? "📱 " : "✓ ") : "○ ";
            html += '<button type="button" class="cps-file-pill' + cls + '" data-copy-fn="' + targetFn + '" title="Dotknij, aby skopiować nazwę pliku">' +
              '<span class="cps-fp-fn">' + mark + targetFn + '</span>' +
              '<span class="cps-fp-sub">' + it.label + '</span>' +
            '</button>';
          });
          html += '</div>';
        });
        listPanel.innerHTML = html;

        listPanel.querySelectorAll("[data-copy-fn]").forEach(function (pb) {
          pb.addEventListener("click", function () {
            var fn = pb.getAttribute("data-copy-fn");
            var api = window.__lcStudioApi;
            if (api && api.playClick) api.playClick(190);
            copyFilenameToClipboard(fn, "✓ Skopiowano nazwę: " + fn);
          });
        });

        var copyAllBtn = document.getElementById("cpsCopyAllNamesBtn");
        if (copyAllBtn) {
          copyAllBtn.addEventListener("click", function () {
            var lines = [];
            CANDY_PNG_GROUPS.forEach(function (grp) {
              lines.push("=== " + grp.title + " ===");
              grp.items.forEach(function (it) {
                lines.push(it.stem + (suf || "") + ".png  —  " + it.label);
              });
              lines.push("");
            });
            var api = window.__lcStudioApi;
            if (api && api.playClick) api.playClick(205);
            copyFilenameToClipboard(lines.join("\n"), "✓ Skopiowano pełną listę 49 nazw PNG");
          });
        }
      }
    }

    var saveBtn = document.getElementById("cpsSaveSlotBtn");
    if (saveBtn) {
      saveBtn.textContent = (!candyDirty && previewCandySlotId === activeCandySlotId && savedCandySlots[previewCandySlotId])
        ? ("💾 Zapisz " + meta.label + " ✓")
        : ("💾 Zapisz " + meta.label);
    }
  }

  function injectSkinsScaffold() {
    var api = window.__lcStudioApi;

    ["candyActionTrio", "candySectionRibbon", "candyHeroLogoBanner"].forEach(function (oldId) {
      var el = document.getElementById(oldId);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });

    var lockup = document.querySelector("#selectHeader .brand-lockup");
    if (lockup && !document.getElementById("candyHdrLogoImg")) {
      var hLogo = document.createElement("img");
      hLogo.id = "candyHdrLogoImg";
      hLogo.className = "candy-hdr-logo-img";
      hLogo.alt = "Lucky Cash";
      hLogo.decoding = "async";
      lockup.insertBefore(hLogo, lockup.firstChild);
    }

    var hdrActs = document.querySelector("#selectHeader .header-actions");
    if (hdrActs && !document.getElementById("headerCandyToggleBtn")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "headerCandyToggleBtn";
      btn.className = "hdr-candy-toggle";
      btn.title = "Przełącz wzór: Bankowy iOS / Candy 3D / Tytan Dark";
      btn.setAttribute("aria-label", "Przełącz wzór wyglądu");
      btn.innerHTML = '<span class="candy-toggle-emoji">🏦</span><img class="candy-hdr-png-ico" alt="">';
      btn.addEventListener("click", cycleSkinMode);
      hdrActs.insertBefore(btn, hdrActs.firstChild);
    }

    ["headerUndoBtn", "headerBackupBtn", "headerSvgFolderBtn", "togglePrefsBtn"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b && !b.querySelector(".candy-hdr-png-ico")) {
        var im = document.createElement("img");
        im.className = "candy-hdr-png-ico";
        im.alt = "";
        b.appendChild(im);
      }
    });

    var sndB = document.getElementById("headerSoundBtn");
    if (sndB && !sndB.querySelector(".candy-snd-png-on")) {
      var imOn = document.createElement("img");
      imOn.className = "candy-hdr-png-ico candy-snd-png-on";
      imOn.alt = "";
      var imOff = document.createElement("img");
      imOff.className = "candy-hdr-png-ico candy-snd-png-off";
      imOff.alt = "";
      sndB.appendChild(imOn);
      sndB.appendChild(imOff);
    }

    var topCtrls = document.querySelector("#selectScroll .select-top-controls");
    var pickerGrp = document.getElementById("pointPickerGroup");
    if (topCtrls && pickerGrp && !document.getElementById("candyCustomLogoBanner")) {
      var cBan = document.createElement("div");
      cBan.id = "candyCustomLogoBanner";
      cBan.className = "candy-custom-logo-banner";
      cBan.innerHTML = '<img id="candyBannerLogoImg" alt="Lucky Cash" decoding="async">';
      topCtrls.insertBefore(cBan, pickerGrp);
    }

    document.querySelectorAll("#statusStrip .st-chip").forEach(function (chip) {
      if (!chip.querySelector(".candy-st-png-ico")) {
        var im = document.createElement("img");
        im.className = "candy-st-png-ico";
        im.alt = "";
        var svgEl = chip.querySelector("svg.st-ico");
        if (svgEl) chip.insertBefore(im, svgEl);
        else chip.appendChild(im);
      }
    });

    ["launchServiceBtn", "openManageBtn", "openSettleBtn"].forEach(function (id) {
      var db = document.getElementById(id);
      if (db && !db.querySelector(".candy-dock-png-ico")) {
        var im = document.createElement("img");
        im.className = "candy-dock-png-ico";
        im.alt = "";
        db.insertBefore(im, db.firstChild);
      }
    });

    var grid = document.getElementById("machineGrid");
    if (grid && grid.parentNode && !document.getElementById("iosBankSectionHdr")) {
      var bHdr = document.createElement("div");
      bHdr.id = "iosBankSectionHdr";
      bHdr.className = "iosbank-section-hdr iosbank-only-el";
      bHdr.innerHTML = '<span class="iosbank-section-lbl" id="iosBankSectionTitle">KINO KOŁOBRZEG • AUTOMATY</span>';
      grid.parentNode.insertBefore(bHdr, grid);
    }

    var prefDrawer = document.getElementById("prefDrawer");
    if (prefDrawer && !document.getElementById("lcMasterSkinCard")) {
      var skCard = document.createElement("div");
      skCard.id = "lcMasterSkinCard";
      skCard.className = "lc-skin-switcher-card";
      skCard.innerHTML =
        '<div class="lc-skin-switcher-head">' +
          '<span class="lc-skin-switcher-kicker">Wzory nakładek aplikacji</span>' +
          '<span class="lc-skin-switcher-sub" id="lcMasterSkinActiveLbl">Bankowy iOS</span>' +
        '</div>' +
        '<div class="lc-skin-switcher-grid">' +
          '<button type="button" class="lc-skin-btn" data-lc-skin="iosbank">' +
            '<span class="sk-main">🏦 Bank iOS</span>' +
            '<span class="sk-sub">Biały • Prosty</span>' +
          '</button>' +
          '<button type="button" class="lc-skin-btn" data-lc-skin="candy">' +
            '<span class="sk-main">🍬 Candy 3D</span>' +
            '<span class="sk-sub">Pełne PNG</span>' +
          '</button>' +
          '<button type="button" class="lc-skin-btn" data-lc-skin="dark">' +
            '<span class="sk-main">🌙 Tytan Dark</span>' +
            '<span class="sk-sub">Stal CNC • LED</span>' +
          '</button>' +
        '</div>';
      prefDrawer.insertBefore(skCard, prefDrawer.firstChild);

      skCard.querySelectorAll("[data-lc-skin]").forEach(function (b) {
        b.addEventListener("click", function () {
          setActiveSkin(b.getAttribute("data-lc-skin"), false);
        });
      });

      var cpsCard = document.createElement("div");
      cpsCard.id = "lcCandyPngStudioCard";
      cpsCard.className = "cps-card";
      cpsCard.innerHTML =
        '<input type="file" id="cpsLocalPngInput" accept="image/png,.png" multiple class="hidden">' +
        '<div class="cps-head">' +
          '<div class="cps-title-wrap">' +
            '<span class="cps-kicker">🍬 Studio Candy PNG (1–5)</span>' +
            '<span class="cps-dirty-pill">Niezapisane</span>' +
          '</div>' +
          '<div class="cps-head-btns">' +
            '<button type="button" class="cps-mini-btn cps-mini-btn--test" id="cpsTestLocalPngBtn" title="Przetestuj pełne kafelki c_*.png lokalnie przed wrzuceniem na GitHuba">📁 Test PNG</button>' +
            '<button type="button" class="cps-mini-btn" id="cpsRefreshGhBtn" title="Pobierz świeże pliki c_*.png z GitHuba">↻ GitHub</button>' +
            '<button type="button" class="cps-mini-btn hidden" id="cpsExpandBtn">Otwórz ▾</button>' +
          '</div>' +
        '</div>' +
        '<div class="cps-body" id="cpsBodyWrap">' +
          '<div class="cps-slots-grid" id="cpsSlotsGrid"></div>' +

          '<div class="cps-row-box cps-row-box--gold">' +
            '<div class="cps-row-head"><span class="cps-lbl">Skala pełnych kafelków PNG (540×460)</span><span class="cps-val cps-val--gold" id="cpsValFullTileScale">105%</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlFullTileScale" min="90" max="125" step="1" value="105">' +
          '</div>' +

          '<div class="cps-row-box cps-row-box--gold">' +
            '<div class="cps-row-head"><span class="cps-lbl">Wysokość kapsułki SN od dołu (oś Y)</span><span class="cps-val cps-val--gold" id="cpsValSnY">8 px</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlSnY" min="0" max="30" step="1" value="8">' +
            '<div class="cps-row-head"><span class="cps-lbl">Przesunięcie kapsułki SN lewo/prawo (oś X)</span><span class="cps-val cps-val--gold" id="cpsValSnX">0 px</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlSnX" min="-30" max="30" step="1" value="0">' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Kapsułka SN z diodą LED na dole</span></div>' +
            '<div class="cps-seg" id="cpsSnPillSeg">' +
              '<button type="button" data-snpill="glass">Jasna szklana</button>' +
              '<button type="button" data-snpill="dark">Ciemna dymiona</button>' +
            '</div>' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Górny znaczek 3D statusu (prawy róg)</span></div>' +
            '<div class="cps-seg" id="cpsTopBadgeSeg">' +
              '<button type="button" data-tbadge="smart">Odczytaj + ✓</button>' +
              '<button type="button" data-tbadge="all">Wszystkie 3</button>' +
              '<button type="button" data-tbadge="off">Ukryj</button>' +
            '</div>' +
            '<div class="cps-seg" id="cpsDimDoneSeg">' +
              '<button type="button" data-dimdone="on">Przygaś Gotowe: WŁ</button>' +
              '<button type="button" data-dimdone="off">Bez przygaszania</button>' +
            '</div>' +
          '</div>' +

          '<div class="cps-row-box cps-row-box--gold">' +
            '<div class="cps-row-head"><span class="cps-lbl">Moc złotego podświetlenia LED (kliknięcie)</span><span class="cps-val cps-val--gold" id="cpsValGoldGlow">100%</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlGoldGlow" min="40" max="160" step="5" value="100">' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Pozycja górnego logo (c_logo.png)</span></div>' +
            '<div class="cps-seg" id="cpsLogoPosSeg">' +
              '<button type="button" data-lpos="header">W pasku górnym</button>' +
              '<button type="button" data-lpos="banner">Szeroki baner</button>' +
            '</div>' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Tło Candy (c_tlo.png) i odcień bazowy</span><input type="color" class="lns-color-pick" id="cpsBaseTintInput" value="#ffe1ee" aria-label="Kolor bazowy Candy"></div>' +
            '<div class="cps-seg" id="cpsBgModeSeg">' +
              '<button type="button" data-bgm="cover">Pełny ekran</button>' +
              '<button type="button" data-bgm="tile">Kafelki</button>' +
              '<button type="button" data-bgm="gradient">Tylko gradient</button>' +
            '</div>' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Kolor żelków (dla maszyn bez pełnego PNG)</span></div>' +
            '<div class="cps-seg" id="cpsColorModeSeg">' +
              '<button type="button" data-cm="mix">🎨 Pastelowy Mix</button>' +
              '<button type="button" data-cm="status">🚦 Wg statusu</button>' +
            '</div>' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Skala górnego logo (c_logo.png)</span><span class="cps-val" id="cpsValLogoScale">100%</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlLogoScale" min="60" max="180" step="2" value="100">' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Wielkość rysunków tymczasowych (gdy brak c_*.png)</span><span class="cps-val" id="cpsValMachPx">66 px</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlMachPx" min="44" max="96" step="2" value="66">' +
          '</div>' +

          '<div class="cps-row-box">' +
            '<div class="cps-row-head"><span class="cps-lbl">Skala ikon przycisków (Statusy / Dock / Góra)</span><span class="cps-val" id="cpsValBtnScale">100%</span></div>' +
            '<input type="range" class="br-slider" id="cpsSlBtnScale" min="75" max="150" step="5" value="100">' +
          '</div>' +

          '<div class="cps-status-box">' +
            '<div class="cps-status-top">' +
              '<span class="cps-status-txt" id="cpsStatusSummaryTxt">GitHub (c_*.png): 0 / 49 aktywne</span>' +
              '<button type="button" class="cps-mini-btn hidden" id="cpsClearLocalTestsBtn">✕ Wyczyść testy</button>' +
            '</div>' +
            '<button type="button" class="cps-list-toggle" id="cpsToggleFilesListBtn">📋 Lista nazw 49 plików PNG na GitHuba ▾</button>' +
            '<div class="cps-files-panel hidden" id="cpsFilesListPanel"></div>' +
          '</div>' +

          '<div class="cps-actions">' +
            '<button type="button" class="lns-revert-btn" id="cpsRevertSlotBtn">Cofnij</button>' +
            '<button type="button" class="cps-save-btn" id="cpsSaveSlotBtn">💾 Zapisz Domyślny</button>' +
          '</div>' +
        '</div>';

      if (skCard.nextSibling) prefDrawer.insertBefore(cpsCard, skCard.nextSibling);
      else prefDrawer.appendChild(cpsCard);

      document.getElementById("cpsExpandBtn").addEventListener("click", function () {
        candyStudioExpanded = !candyStudioExpanded;
        if (candyStudioExpanded && !candyProbeRanOnce) probeAllCandyGithubPngs(false);
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsRefreshGhBtn").addEventListener("click", function () {
        if (activeSkin !== "candy") setActiveSkin("candy", true);
        if (api && api.playClick) api.playClick(200);
        probeAllCandyGithubPngs(true);
        if (api && api.showToast) api.showToast("↻ Pobieram świeże pełne kafelki PNG z GitHuba...");
      });

      document.getElementById("cpsTestLocalPngBtn").addEventListener("click", function () {
        if (api && api.playClick) api.playClick(190);
        var inp = document.getElementById("cpsLocalPngInput");
        if (inp) { inp.value = ""; inp.click(); }
      });

      document.getElementById("cpsLocalPngInput").addEventListener("change", function (ev) {
        importLocalTestCandyPngs(ev.target.files);
      });

      document.getElementById("cpsClearLocalTestsBtn").addEventListener("click", function () {
        if (api && api.playClick) api.playClick(180);
        clearAllCandyLocalTests();
        if (api && api.showToast) api.showToast("✓ Usunięto lokalne pliki testowe — aktywny GitHub");
      });

      document.getElementById("cpsSlFullTileScale").addEventListener("input", function (ev) {
        candyCfg.fullTileScale = Number(ev.target.value) || 105;
        candyDirty = true;
        document.getElementById("cpsValFullTileScale").textContent = candyCfg.fullTileScale + "%";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsSlSnY").addEventListener("input", function (ev) {
        candyCfg.snOffsetY = Number(ev.target.value);
        candyDirty = true;
        document.getElementById("cpsValSnY").textContent = candyCfg.snOffsetY + " px";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsSlSnX").addEventListener("input", function (ev) {
        candyCfg.snOffsetX = Number(ev.target.value);
        candyDirty = true;
        document.getElementById("cpsValSnX").textContent = candyCfg.snOffsetX + " px";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsSlGoldGlow").addEventListener("input", function (ev) {
        candyCfg.goldGlowPct = Number(ev.target.value) || 100;
        candyDirty = true;
        document.getElementById("cpsValGoldGlow").textContent = candyCfg.goldGlowPct + "%";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.querySelectorAll("#cpsSnPillSeg button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (api && api.playClick) api.playClick(185);
          candyCfg.snPillTheme = b.getAttribute("data-snpill") || "glass";
          candyDirty = true;
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
        });
      });

      document.querySelectorAll("#cpsTopBadgeSeg button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (api && api.playClick) api.playClick(185);
          candyCfg.topBadgeMode = b.getAttribute("data-tbadge") || "smart";
          candyDirty = true;
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
        });
      });

      document.querySelectorAll("#cpsDimDoneSeg button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (api && api.playClick) api.playClick(185);
          candyCfg.dimDone = (b.getAttribute("data-dimdone") !== "off");
          candyDirty = true;
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
        });
      });

      document.querySelectorAll("#cpsLogoPosSeg button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (api && api.playClick) api.playClick(185);
          candyCfg.logoPos = b.getAttribute("data-lpos") || "header";
          candyDirty = true;
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
        });
      });

      document.querySelectorAll("#cpsBgModeSeg button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (api && api.playClick) api.playClick(185);
          candyCfg.bgMode = b.getAttribute("data-bgm") || "cover";
          candyDirty = true;
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
        });
      });

      document.getElementById("cpsBaseTintInput").addEventListener("input", function (ev) {
        candyCfg.baseTint = ev.target.value || "#ffe1ee";
        candyDirty = true;
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.querySelectorAll("#cpsColorModeSeg button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (api && api.playClick) api.playClick(185);
          candyCfg.colorMode = b.getAttribute("data-cm") || "mix";
          candyDirty = true;
          applyCandyPngAssetsToDom();
          renderCandyStudioCardUi();
        });
      });

      document.getElementById("cpsSlLogoScale").addEventListener("input", function (ev) {
        candyCfg.logoScale = Number(ev.target.value) || 100;
        candyDirty = true;
        document.getElementById("cpsValLogoScale").textContent = candyCfg.logoScale + "%";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsSlMachPx").addEventListener("input", function (ev) {
        candyCfg.machIcoPx = Number(ev.target.value) || 66;
        candyDirty = true;
        document.getElementById("cpsValMachPx").textContent = candyCfg.machIcoPx + " px";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsSlBtnScale").addEventListener("input", function (ev) {
        candyCfg.btnIcoScale = Number(ev.target.value) || 100;
        candyDirty = true;
        document.getElementById("cpsValBtnScale").textContent = candyCfg.btnIcoScale + "%";
        applyCandyPngAssetsToDom();
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsToggleFilesListBtn").addEventListener("click", function () {
        if (api && api.playClick) api.playClick(180);
        candyFilesListOpen = !candyFilesListOpen;
        if (candyFilesListOpen && !candyProbeRanOnce) probeAllCandyGithubPngs(false);
        renderCandyStudioCardUi();
      });

      document.getElementById("cpsSaveSlotBtn").addEventListener("click", saveCurrentCandySlot);
      document.getElementById("cpsRevertSlotBtn").addEventListener("click", revertCurrentCandySlot);
    }

    wireExistingStyleControlsToSkins();
  }

  function augmentDropdownsWithMasterSkins() {
    if (isInjectingSelects) return;
    isInjectingSelects = true;
    var selList = Array.from(document.querySelectorAll("#themeProfileSelect, #tmcSelect_bg, [data-rsl-select]"));
    selList.forEach(function (sel) {
      if (!sel) return;
      var old = sel.querySelector('optgroup[data-master-skins="1"]');
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var grp = document.createElement("optgroup");
      grp.setAttribute("label", "★ Wzory nakładek (Bankowy iOS / Candy / Dark)");
      grp.setAttribute("data-master-skins", "1");

      var items = [
        { val: "mskin__iosbank", txt: "🏦 Wzór: Bankowy iOS (Biały • Proste kafelki)" },
        { val: "mskin__candy",   txt: "🍬 Wzór: Candy 3D (Pełne kafelki PNG)" },
        { val: "mskin__dark",    txt: "🌙 Wzór: Tytan Dark (Stal CNC & LED)" }
      ];
      items.forEach(function (it) {
        var opt = document.createElement("option");
        opt.value = it.val;
        opt.textContent = it.txt;
        grp.appendChild(opt);
      });
      sel.insertBefore(grp, sel.firstChild);

      if (activeSkin === "iosbank") sel.value = "mskin__iosbank";
      else if (activeSkin === "candy") sel.value = "mskin__candy";
    });
    isInjectingSelects = false;
  }

  function wireExistingStyleControlsToSkins() {
    augmentDropdownsWithMasterSkins();

    var selIds = ["#themeProfileSelect", "#tmcSelect_bg", "[data-rsl-select]"];
    document.querySelectorAll(selIds.join(",")).forEach(function (sel) {
      if (sel.getAttribute("data-mskin-wired") === "1") return;
      sel.setAttribute("data-mskin-wired", "1");

      sel.addEventListener("change", function (ev) {
        var val = String(ev.target.value || "");
        if (val.indexOf("mskin__") === 0) {
          ev.stopImmediatePropagation();
          setActiveSkin(val.slice(7), false);
          return;
        }
        if (val.indexOf("rsl__") === 0 && activeSkin !== "dark") {
          setActiveSkin("dark", true);
        }
      }, true);

      new MutationObserver(function () {
        if (!isInjectingSelects && !sel.querySelector('optgroup[data-master-skins="1"]')) {
          augmentDropdownsWithMasterSkins();
        }
      }).observe(sel, { childList: true });
    });

    var slotsGrid = document.getElementById("lnsSlotsGrid");
    if (slotsGrid && slotsGrid.getAttribute("data-mskin-wired") !== "1") {
      slotsGrid.setAttribute("data-mskin-wired", "1");
      slotsGrid.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-lns-slot]") : null;
        if (btn && activeSkin !== "dark") {
          setActiveSkin("dark", true);
        }
      }, true);
    }
  }

  function decorateActiveSkinTiles() {
    var grid = document.getElementById("machineGrid");
    if (!grid) return;

    var tiles = grid.querySelectorAll(".machine-tile");
    var ptNameEl = document.getElementById("heroPointName");
    var n = tiles.length;
    var countLabel = ptNameEl
      ? (ptNameEl.textContent.toUpperCase() + " • " + n + (n === 1 ? " AUTOMAT" : " AUTOMATÓW"))
      : ("AUTOMATY • " + n);

    var bankTitle = document.getElementById("iosBankSectionTitle");
    if (bankTitle) bankTitle.textContent = countLabel;

    if (activeSkin !== "candy") {
      for (var c = 0; c < tiles.length; c++) {
        tiles[c].classList.remove("is-candy-full-png");
      }
      return;
    }

    var segDone = document.getElementById("heroSegDone");
    var track = document.querySelector(".ph-progress-track");
    if (segDone && track) {
      track.style.setProperty("--candy-prog-pct", segDone.style.width || "16%");
    }

    var suf = getCandySlotMeta(previewCandySlotId).suffix;

    for (var i = 0; i < tiles.length; i++) {
      var tile = tiles[i];
      for (var f = 0; f < 6; f++) tile.classList.remove("candy-flav-" + f);

      var vis = resolveTileVisualInfo(tile);
      tile.classList.toggle("is-candy-full-png", Boolean(vis.isFullPng));

      if (!vis.isFullPng) {
        var flavIdx = i % 6;
        if (candyCfg.colorMode === "status") {
          if (tile.classList.contains("st-read_done")) flavIdx = 0;
          else if (tile.classList.contains("st-to_read")) flavIdx = 4;
          else flavIdx = 1;
        }
        tile.classList.add("candy-flav-" + flavIdx);
      }

      var topBadge = tile.querySelector(".candy-top-badge");
      if (!topBadge) {
        topBadge = document.createElement("span");
        topBadge.className = "candy-top-badge candy-only-el";
        topBadge.setAttribute("aria-hidden", "true");
        tile.appendChild(topBadge);
      }

      var icoBox = tile.querySelector(".candy-tile-ico");
      if (!icoBox) {
        icoBox = document.createElement("div");
        icoBox.className = "candy-tile-ico candy-only-el";
        var imgEl = document.createElement("img");
        imgEl.decoding = "async";
        imgEl.alt = "";
        icoBox.appendChild(imgEl);
        tile.insertBefore(icoBox, tile.firstChild);
      }

      var cacheSig = suf + "|" + (vis.isFullPng ? "full:" : "ico:") + vis.src;
      if (icoBox.getAttribute("data-ico-sig") !== cacheSig) {
        icoBox.setAttribute("data-ico-sig", cacheSig);
        var im = icoBox.querySelector("img");
        if (im) {
          im.onerror = (function (imgNode, fbUri) {
            return function () {
              imgNode.onerror = null;
              if (fbUri) imgNode.src = fbUri;
            };
          })(im, vis.fallbackSvg);
          im.src = vis.src;
        }
      }
    }
  }

  function syncSkinSwitcherUi() {
    var emojiEl = document.querySelector("#headerCandyToggleBtn .candy-toggle-emoji");
    if (emojiEl) {
      var icons = { iosbank: "🏦", candy: "🍬", dark: "🌙" };
      emojiEl.textContent = icons[activeSkin] || "🏦";
    }

    var lbl = document.getElementById("lcMasterSkinActiveLbl");
    if (lbl) {
      var names = { iosbank: "Bankowy iOS (Biały)", candy: "Candy 3D (Pełne PNG)", dark: "Tytan Dark" };
      lbl.textContent = names[activeSkin] || "Bankowy iOS";
    }

    document.querySelectorAll("#lcMasterSkinCard [data-lc-skin]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-lc-skin") === activeSkin);
    });

    augmentDropdownsWithMasterSkins();
    renderCandyStudioCardUi();
  }

  function applySkinModeDom() {
    document.body.classList.toggle("lc-iosbank-mode", activeSkin === "iosbank");
    document.body.classList.toggle("lc-candy-mode", activeSkin === "candy");

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      if (activeSkin === "iosbank") metaTheme.setAttribute("content", "#FFFFFF");
      else if (activeSkin === "candy") metaTheme.setAttribute("content", candyCfg.baseTint || "#FFE1EE");
      else metaTheme.setAttribute("content", "#070B13");
    }

    applyCandyPngAssetsToDom();
    syncSkinSwitcherUi();
  }

  function bootMasterSkins() {
    injectSkinsScaffold();
    loadCandyLocalTestsFromIdb();
    if (activeSkin === "candy") {
      probeAllCandyGithubPngs(false);
    }
    applySkinModeDom();

    var grid = document.getElementById("machineGrid");
    if (grid) {
      new MutationObserver(function () {
        decorateActiveSkinTiles();
      }).observe(grid, { childList: true });
    }

    var heroLbl = document.getElementById("heroProgressLbl");
    if (heroLbl) {
      new MutationObserver(function () {
        decorateActiveSkinTiles();
      }).observe(heroLbl, { childList: true, characterData: true, subtree: true });
    }

    var entryRoot = document.getElementById("entryRoot");
    if (entryRoot) {
      new MutationObserver(function () {
        syncScreen2CandyIcons();
      }).observe(entryRoot, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMasterSkins);
  } else {
    bootMasterSkins();
  }
})();
