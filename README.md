# Huakaʻi

A two-player card game dealt from the eight main Hawaiian islands. Match the island, a neighboring island in the chain, or the number; lay twins and lei runs; play Waʻa, Pele, Nalu, Hoʻokupu, Kapu and Ānuenue cards. First to empty their hand wins the round.

It runs in the phone's browser, can be installed to the Home Screen, works offline (one phone and against the computer) and needs no Claude account.

## Play

- **App:** https://lewisdiwinslio.github.io/huakai/ (GitHub Pages from `main`).
- **Two phones:** one of you taps *Two phones → Start a table* and reads out the 5-letter table code; the other taps *Two phones*, enters the code and *Join the table*. Both phones need to be online. The phones connect directly to each other; the free PeerJS service (0.peerjs.com) only introduces them. If a phone refreshes or loses signal, it reconnects to the same table on its own.
- **One phone:** pass the phone back and forth; your hand is covered between turns.
- **Against the computer:** a built-in opponent (plain code, no AI service).

Full rules are under **Menu** in the app. **Table helpers** (raised playable cards, the island chain strip and banners) can be switched off there to play like a bare table.

## Files

- `index.html` — the whole game.
- `sw.js`, `manifest.json`, `icon*` — offline support and Home Screen install. When you change files, bump `C` in `sw.js` (e.g. `huakai-v2`) so phones pick up the new version.
- `fonts/` — Alfa Slab One and Nunito (SIL Open Font License).
- `peerjs.min.js` — PeerJS 1.5.4 (MIT, see `peerjs-LICENSE`).
