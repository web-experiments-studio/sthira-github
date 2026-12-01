# Sthira

*sthira-sukham āsanam*, Yoga Sūtra 2.46: let the posture be steady, and at ease.

Tell Sthira how you feel, in a sentence or by choosing up to two moods and your body's energy, and it offers one verse from the Yoga Sūtras of Patañjali or the Bhagavad Gītā plus one yoga posture, shown as an animated figure. Moods can disagree ("tired but excited", "sad but energetic"). Nothing repeats back to back.

- 96 verses (Devanāgarī, IAST transliteration, a short English paraphrase and a one-line reflection)
- 40 postures, each animated with a small angle-based skeleton drawn in SVG, with steps and a safety note
- Two guide figures, Asha and Arun, picked at random
- A drawn forest backdrop (day and night, follows your system theme)
- Soft meditative sound synthesised in the browser with the Web Audio API (no audio files). It starts on the first click or key press, because browsers block autoplay, and can be toggled from the top pill
- One screen on desktop (no scrolling); stacks and scrolls on narrow or short windows
- No tracking, no cookies, no backend. The only thing stored is your sound on/off choice in `localStorage`

## Run it locally

It is a static page, so any static server works:

```bash
python build.py            # builds index.html from src/
python -m http.server 8000 # then open http://localhost:8000
```

## Publish with GitHub Pages

1. Create a new repository on GitHub and push this folder to the `main` branch.
2. In the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push (or run the workflow from the **Actions** tab). The workflow in `.github/workflows/pages.yml` builds the page and publishes it at `https://<your-user>.github.io/<repo>/`.

## Project layout

```
index.html          built page (committed so the repo also works without a build)
src/template.html   page, styles and logic
src/poses.js        the 40 postures (angles, steps, notes, which moods they suit)
src/verses.json     the 96 verses
build.py            joins the three into index.html
```

To add a verse, append an object to `src/verses.json` (`src`, `sys`, `dev`, `iast`, `en`, `why`, `moods`) and run `python build.py`.

## Fonts

All fonts are free and open licence (SIL Open Font License 1.1), loaded from Google Fonts:

- **Albert Sans** for all Latin text
- **Noto Serif Devanāgarī** for the Sanskrit

Visitors' browsers contact Google Fonts to load them. To self-host instead, download the font files, add `@font-face` rules at the top of `src/template.html`, remove the Google Fonts `<link>`, and run `python build.py`.

## Content and accuracy

- The English lines are short paraphrases written for reflection, not scholarly translations.
- The Bhagavad Gītā Sanskrit comes from a public-domain source. The Yoga Sūtra Sanskrit was typed from memory and only partly cross-checked, so **have a Sanskrit teacher review the verses before sharing widely.**
- This is general wellbeing guidance, not medical advice.

## Licence

Code: MIT, see [LICENSE](LICENSE). The verse paraphrases and reflections are included under the same licence. The Sanskrit source texts are traditional and in the public domain.
