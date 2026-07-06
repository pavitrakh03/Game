# Style Sprint 🧵

An interactive styling game built for undergraduate fashion design students — no installs, no build step, just a browser.

Four rounds, one dress form:

1. **Palette Brief** — read a client mood and pick the color story that actually delivers it.
2. **Silhouette Balance** — match the silhouette technique to the proportion goal.
3. **Build the Look** — drag or tap garments, shoes and an accessory onto the dress form for four real-world briefs.
4. **Fabric Sense** — match fabric to mood and function.

Each question runs on a 20–30 second pin timer with a speed bonus, and your total converts into a studio rank at the end (Emerging Stylist → Creative Director). Scores are saved to a local leaderboard on your device, so a classroom can pass one laptop around and compare.

## Play it

**Fastest way:** double-click `index.html`. It runs entirely in the browser, offline, with no server or dependencies.

**Host it for a class (GitHub Pages):**
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set Source to `Deploy from a branch`, pick your default branch and the `/ (root)` folder.
4. Save — GitHub gives you a link like `https://<username>.github.io/<repo>/` to share with students on any phone or laptop.

## Files

```
index.html   structure and screens
style.css    design system (colors, type, layout, responsive rules)
script.js    game data, scoring, timer and interactions
```

All game content — briefs, palettes, silhouettes, fabrics and outfit options — lives in the `ROUNDS` array at the top of `script.js`. To adapt the game for a different unit (e.g. menswear tailoring, sustainable fashion, historical costume), edit or extend that array; the rest of the app adapts automatically since scoring, timers and rendering are all driven by the data.

## Notes for instructors

- Works fully offline after the first load (fonts are the only external request; the game still runs without them, just with fallback system fonts).
- No accounts, tracking, or backend — the only data stored is an optional name + score in the browser's local storage, and only on the device it's played on.
- Built with vanilla HTML/CSS/JS, so there's nothing to install and nothing to keep updated.

## License

Free to use, remix and hand out to students as-is.
