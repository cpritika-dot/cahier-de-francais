# Cahier de français

A French practice notebook that runs in the browser. Plain HTML, CSS and JavaScript, with no build step and no dependencies to install.

## What it does

- **Vocabulary:** word tests by level, from A1 to B2.
- **Verb conjugations:** tests with corrections.
- **Conversation:** a chat with Claude in French or another language, with corrections.
- **Results:** scores, mistakes, practice time and progress by level.

## Run it

Serve the folder and open http://localhost:8000:

```sh
python3 -m http.server 8000
```

## What needs Claude

The app was built as a Claude artifact and uses `window.claude`, which only exists on claude.ai. Anywhere else, including GitHub Pages:

| Feature | Outside claude.ai |
| --- | --- |
| Word and verb tests | Work |
| Progress | Saved in this browser only, not synced to an account |
| Reading aloud | Uses the device's own voice, if it has one |
| Conversation replies and scenes | Not available |
| Sentence checking by Claude | Not available |

To use these elsewhere, replace the `window.claude.use(...)` calls in `conversation.js` and `vocabulary.js` with your own backend. Never put an API key in these files: anyone who opens the page can read it.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page layout, styles and navigation |
| `vocabulary.js` | Word and verb tests |
| `conversation.js` | Conversation and results |
| `verbs.js`, `objects.js` | Conjugation engine, and how verbs take their objects |
| `words.js`, `examples-en.js`, `focus.js` | Word lists, example translations and themes |
| `freq.js`, `lexicon.js` | Word frequency ranking, and how it becomes levels |
| `levels.js`, `time.js`, `mascot.js` | Scoring by level, practice time and the coffee cup |

## Word data licence

`freq.js` is adapted from [Lexique 3.83](http://www.lexique.org) (New & Pallier) and is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Meanings and the choice of everyday words were added to it. No licence has been chosen yet for the rest of the code.
