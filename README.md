# Pharmacy Simulator – Zambia

A free, mobile-friendly virtual retail pharmacy simulator. A virtual patient walks in; you ask questions, decide what to do, counsel, and get a scored result with feedback. Works offline once loaded (installable on phones).

**Training tool only. Not clinical advice.** Cases are drafted from the Zambia Standard Treatment Guidelines and must be reviewed by a qualified pharmacist before real use.

## Files
- `index.html`: the page
- `style.css`: styling (light and dark mode)
- `app.js`: the app logic and scoring
- `cases.json`: all cases (edit this to add or change cases)
- `manifest.webmanifest`, `sw.js`, `icon.svg`: make it installable and offline

## Run it
It must be served over http, not opened as a plain file.
- Locally: `python3 -m http.server 8000`, then open http://localhost:8000
- Online: see "Publish for free" below.

## Publish for free (GitHub Pages)
1. Create a GitHub account and a new public repository, e.g. `pharmacy-simulator`.
2. Upload all files in this folder to the repository (Add file → Upload files).
3. Go to Settings → Pages. Under "Build and deployment", choose "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/pharmacy-simulator/`. Share that link.

## Add a case
Add an object to `cases.json`:

```json
{
  "t": "Case title",
  "c": "Category",
  "src": "STG chapter reference",
  "i": "What the customer says when they walk in",
  "q": [["Question to ask", "Patient's answer", 1], ["Irrelevant question", "Answer", 0]],
  "d": [["Action option", 40, "Feedback"], ["Wrong option", 0, "Why it is wrong"]],
  "o": [["Correct counselling point", 1], ["Unsafe advice", 0]]
}
```

- In `q`, the last value is 1 for an important question and 0 for an irrelevant one.
- In `d`, exactly one option should score 40.
- In `o`, 1 is correct advice and 0 is unsafe advice.
- Keep a reviewer's name in your own records for every case you publish.

## Scoring
Questions 40 points, decision 40 points, counselling 20 points, minus 3 for each irrelevant question. Best scores are saved on the user's device.

## Licence
MIT. See `LICENSE`.
