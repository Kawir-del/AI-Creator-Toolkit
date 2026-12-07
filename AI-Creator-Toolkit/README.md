# AI Creator Toolkit

A free, beginner-friendly, browser-based toolkit for creators. Draft social hooks, outline short-form videos, build prompts for image/video tools, and organise content ideas — all in one place.

**Live demo:** Publish this repository with GitHub Pages (instructions below).

## Features

- **Hook generator:** Create five opening-hook ideas from a topic, with different tones and platform labels.
- **Video script builder:** Build a short-form script outline with a hook, context, main value, payoff, and call to action.
- **AI prompt builder:** Turn a creative brief into a structured image, video, thumbnail, or B-roll prompt.
- **Content planner:** Add, track, and delete ideas with platform, date, and status.
- **Privacy-friendly:** No account, API key, backend, or external AI service required. Planner data is stored in your browser using `localStorage`.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a **public** GitHub repository named `AI-Creator-Toolkit`.
2. Upload `index.html`, `styles.css`, `app.js`, `README.md`, `LICENSE`, and `CONTRIBUTING.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages settings.

## Project structure

```text
AI-Creator-Toolkit/
├── index.html
├── styles.css
├── app.js
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

## Roadmap

- [ ] Add editable hook templates and more tones
- [ ] Export the content plan as CSV
- [ ] Add a searchable prompt library
- [ ] Add accessibility and mobile usability improvements
- [ ] Invite community contributions and translate the interface

## Current limitations

The generators use local templates, not a connected language model. They provide starting points that should be edited and fact-checked. The content planner is saved only in the current browser; clearing browser data can remove it.

## Contributing

Bug reports, feature suggestions, documentation improvements, and code contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT. See [LICENSE](LICENSE).
