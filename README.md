# Character Counter

Type or paste text to see character, word, and sentence counts, estimated reading time, and letter frequencies as you write. This app is a solution to the [Frontend Mentor Character Counter challenge](https://www.frontendmentor.io/challenges/character-counter-znSgeWs_i6).

## Table of contents

- [Features](#features)
- [Built with](#built-with)
- [Desktop screenshot](#desktop-screenshot)
- [Links](#links)
- [Run locally](#run-locally)
- [Deploy to GitHub Pages](#deploy-to-github-pages)
- [Implementation](#implementation)
- [What I learned](#what-i-learned)
- [AI collaboration and testing](#ai-collaboration-and-testing)

## Features

- **Text statistics** update as you type. Select **Exclude Spaces** to omit spaces, tabs, and line breaks from the character count.
- **Set Character Limit** accepts a positive whole number. A warning appears when you exceed the limit, and you can keep typing.
- **Reading time** is estimated at 200 words per minute.
- **Letter density** shows how often each Unicode letter appears and its share of all letters in the text. Uppercase and lowercase letters count together. The five most frequent letters appear first. Select **See more letters** to view the rest.
- **Light and dark themes** follow your system preference on the first visit. The app saves your chosen theme in the browser for future visits.

## Built with

- **HTML** for the text editor, labeled inputs, and buttons.
- **CSS** with Flexbox, Grid, and mobile-first media queries for the responsive layout.
- **JavaScript** for live statistics, using `Intl.Segmenter` to count grapheme clusters and sentences.
- **Browser APIs** for theme preferences. `matchMedia()` reads the system color scheme, and `localStorage` remembers the selected theme.

## Desktop screenshot

![Initial desktop view at 1440 pixels wide, with character, word, and sentence counts arranged in a row below the text box](./screenshot.jpg)

## Links

- Solution URL: [View the solution on GitHub](https://github.com/jonghwascript/character-counter)
- Live Site URL: [Character Counter on GitHub Pages](https://jonghwascript.github.io/character-counter/)

## Run locally

Clone the repository with Git.

```sh
git clone https://github.com/jonghwascript/character-counter.git
```

Open `character-counter/index.html` in a browser that supports `Intl.Segmenter`. The app runs directly from the project files without package installation or a build step.

## Deploy to GitHub Pages

In the repository settings, open **Pages** and select **GitHub Actions** as the publishing source. Push the workflow and site files to `main` to trigger deployment. Subsequent pushes to `main` update the site automatically. Track each deployment in the repository's **Actions** tab.

## Implementation

- **Text segmentation.** JavaScript's `Intl.Segmenter` identifies grapheme clusters and sentence boundaries. For example, the emoji `👍🏽` counts as one character. The word counter counts groups of non-whitespace characters separated by whitespace. [Counting logic](./app.js)
- **Responsive layout.** The statistics cards stack vertically on mobile. At 768px, CSS Grid places all three cards in one row. At 1440px, card padding and section spacing adjust to match the desktop design. [Stylesheet](./styles.css)
- **Accessibility.** The text box keeps a visible keyboard focus outline when the character-limit warning is active. On-screen counts update immediately, and the screen reader summary updates after an 800 ms pause in typing. [Page markup](./index.html)

**Keyboard and pointer checks.** Native controls follow page order. To verify keyboard-only operation, use Tab and Shift+Tab to move between controls. Activate the theme button with Enter or Space, type `abcdef` in the text box, toggle each checkbox with Space, enter a character limit, then expand and collapse **See more letters** with Enter or Space. The limit field joins the tab order when enabled, and the letter toggle appears after six distinct letters.

A markup and CSS review confirmed that every control shares a visible keyboard focus outline. To check pointer feedback in both themes, hover over the same controls. Both buttons use a brightness filter, and the text box changes background. The checkbox labels show a pointer cursor. The number field relies on the browser’s default hover behavior. [Interaction styles](./styles.css)

## What I learned

- Counting `👍🏽` helped me understand grapheme clusters. Even counting Unicode code points gives two for that emoji, while a reader sees one character. Next time I’d start with examples like this and a Korean syllable written with separate jamo to define what the counter should count.
- I practiced choosing when to announce a result. Resetting the 800 ms timer on each keystroke lets the visible count stay current while the screen reader summary waits for a pause. I’d test that delay with screen reader users, especially when typing past the character limit also triggers a warning.

## AI collaboration and testing

Codex helped review the responsive breakpoints and improve keyboard focus indicators and error messages using an accessibility checklist. Checks in Microsoft Edge covered character-limit validation, duplicate warning updates, the delayed statistics summary, and the letter-density toggle. Screen reader announcement order and appearance in Windows High Contrast mode still need manual testing.
