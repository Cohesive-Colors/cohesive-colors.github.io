---
name: microinteractions
description: "Build, adapt, or review a small UI interaction from microinteractions.dev, with its exact timing, thresholds, and keyboard and touch behavior, as a shadcn React component or as HTML, CSS, and JavaScript. Use when a request involves one of these: button label that swaps on hover, hold to delete, chevron to arrow, link underline animation, sliding tab underline, carousel dots, table of contents, animated radio buttons, custom select, slider value label, FAQ accordion, drag to check rows, resizable sidebar, sortable list. Also use when someone names microinteractions.dev or one of its studies, or asks which interactions it has."
---

# Microinteractions

Studies of small UI interactions from https://microinteractions.dev/, by Juan Di Nella. The durations, distances, and thresholds in a study were tuned together, so a version written from memory looks right and behaves wrong. Read the study before writing code.

Each study has an id:

- Page with the live demo: `https://microinteractions.dev/{id}/`
- Markdown with the reasoning and the source: `https://microinteractions.dev/markdown/{id}.md`
- React component: `https://microinteractions.dev/r/{id}.json` (all of them: https://microinteractions.dev/r/registry.json)

## Studies

- `text-swap` **Text swap button**: Swap labels without changing the button width. Asked for as: button label that swaps on hover, text roll. 220ms, ease-out-quint.
- `hold-confirm` **Hold to confirm button**: Hold the button for 1,200ms to confirm. Release early to cancel. Asked for as: hold to delete, press and hold, long-press confirm. 1200ms, linear.
- `chevron-morph` **Chevron morph buttons**: Extend a chevron into an arrow on hover. Asked for as: chevron to arrow, previous and next buttons, carousel arrows. 190ms, ease-out-expo.
- `plucked-underline` **Plucked underline**: Pluck a link underline like a string tuned by its length. Asked for as: link underline animation, nav link hover. 400–1200ms, linear() · damped.
- `tab-indicator` **Tab indicator**: Slide the underline to the chosen tab without moving the labels. Asked for as: sliding tab underline, animated tabs. 250ms, ease-out-quint.
- `worm-dots` **Worm dots**: Drag along the dots to scrub the slides, with a worm that follows the scroll. Asked for as: carousel dots, pagination dots, page indicator. 80–360ms, ease-out-quint.
- `tick-rail` **Tick rail**: Grow the ticks around the pointer and preview the section under it. Asked for as: table of contents, scrollspy, section navigation. 120–200ms, ease-out-quint.
- `gooey-radio-group` **Gooey radio group**: Pour the selection from one option to the next. Asked for as: animated radio buttons, liquid or blob selection. 340ms, ease-in-out-cubic.
- `aligned-select` **Aligned select**: Open the menu with the current option on top of the trigger. Asked for as: custom select, macOS-style pop-up menu, dropdown to pick a value. 70ms, ease-out.
- `edge-aware-tooltip` **Edge-aware tooltip**: Keep a slider's value label inside its container. Asked for as: slider value label, range input tooltip. linear · 1:1.
- `faq-panel` **FAQ panel**: Slide one panel to the question you open and fit it to the answer. Asked for as: FAQ accordion, expandable questions. 140–300ms, custom ease-in-out.
- `drag-select` **Drag to select**: Check a run of table rows in one drag down the boxes. Asked for as: drag to check rows, table multi-select, bulk selection. 90–160ms, ease-out-quint.
- `resize-handle` **Resize handle**: Show the grip where the pointer meets the divider. Asked for as: resizable sidebar, split pane, draggable divider. 100–240ms, custom ease-out.
- `drag-reorder` **Drag to reorder**: Open a gap in a list that follows the item you drag. Asked for as: sortable list, drag-and-drop list. 250ms, ease-out-quint.

## 1. Find the study

Match what the person does and what happens, not the component's name. "Animated tabs" that swap with a fade are not `tab-indicator`.

```text
Is the request only to see what exists?
├── Yes → list every study with its page link, ask which one and where, and stop. Looking is not permission to edit.
└── No → does a study have the same gesture and the same result?
    ├── Yes → it is the study. Go to 2.
    ├── Same gesture, different result → it is a reference. Go to 2, then take Reference in 3.
    └── No → fetch https://microinteractions.dev/markdown/index.md. Studies published after this file was installed appear only there.
        ├── Found → go to 2.
        └── Not found → say the collection has no study for it and build it without this skill.
            Never credit that code to microinteractions.dev.
```

If the place it goes is unclear, ask before editing.

## 2. Read the study

```sh
curl -fsSL https://microinteractions.dev/markdown/{id}.md -o /tmp/{id}.md
```

Download the file. Fetch tools that summarize drop the thresholds and event order that make the interaction work.

List its `## ` headings, then read everything above `## Implementation`. The `## Prompt` block there is the full specification: Behavior, Timing, Accessibility, Avoid. Then read every section after the code; they cover wiring, forms, keyboard, and touch. The code in between can reach 100 KB, so open only the format you need in 3.

If the site can't be reached, say so and stop. The one-line summaries above are not enough to rebuild a study.

## 3. Choose how it enters the project

Read `package.json`, `components.json`, and any component that already does the job.

```text
Is the study only a reference?
├── Yes → Reference
└── No → does the project already have a component doing this job?
    ├── Yes → Adapt
    └── No → React, Tailwind CSS v4, and a components.json?
        ├── Yes → Install
        └── No → Copy
```

Never add React, Tailwind, or shadcn to a project for one interaction.

- **Install.** With the project's package runner, run `npx shadcn@latest add https://microinteractions.dev/r/{id}.json --dry-run`. If it would overwrite a file, show the person which one and stop, because it may hold their edits. Otherwise run it again with `--yes` instead of `--dry-run`. Never pass `--overwrite`. Then read the installed `.tsx`: its props and comments are the documentation. Never edit `{id}-element.ts`, because it holds the behavior and the next install replaces it.
- **Copy.** Take `## Tailwind implementation` if the project uses Tailwind v4, else `## Implementation`. Keep the custom element's name, the `data-` attributes, and the script as they are, because they reference each other. Extract the code from the download with a command instead of retyping it: one changed line in a 300-line script is hard to see. The HTML shows sample rows, so keep its structure and fill it with the project's content.
- **Adapt.** Edit the existing component with the Prompt as its specification. Keep its name, props, and events, because replacing it breaks its callers.
- **Reference.** Take from the study only the Timing and Accessibility lines about the shared gesture. Tell the person which values came from it and that the rest is custom.

In every branch, match the project's colors, type, radius, spacing, and labels. Never change a duration, easing, delay, distance, or threshold unless the person asks: changing one breaks its balance with the others. Keep the keyboard, focus, touch, and `prefers-reduced-motion` code even where the project has none.

## 4. Connect it

Demos use sample data and reset themselves. Replace the data, the labels, and the handler with the application's own, including what happens while the action is pending and when it fails. An empty callback is not a finished interaction. If the application has no handler yet, say which event to connect instead of inventing one.

Leave a comment with the study's page URL next to the code you installed, copied, or adapted. It credits the source, and the next person finds why a value is 160ms and not 200ms.

## 5. Verify

Run it in a browser and check, in order:

1. `## What to observe`, exactly as written. It is the test for what the study is about.
2. Keyboard only, from Tab to the final state.
3. `prefers-reduced-motion: reduce`.
4. Touch: tap, and a page scroll that starts on the control.

Report each as passed, failed, or not run. A build that compiles verifies none of them.

## Reviewing an existing interaction

Do 1 and 2, then compare the code with the Prompt line by line. Report one row per difference: file and line, what the code does, what the study says, what the person using it notices. Order rows by what breaks: keyboard and screen readers, touch, lost or repeated actions, then timing. Skip naming and styling, and skip a difference the project explains in a comment. Don't edit until asked.
