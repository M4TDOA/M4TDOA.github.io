# m4tdoa.github.io

My projects page: https://m4tdoa.github.io

The page reads my public repos from GitHub when someone visits, so new projects, releases and screenshots appear without editing it.

- Add the topic `hide-from-site` to a repo to leave it out.
- Add the topic `featured` to put it first.
- Forks and archived repos are skipped.
- `index.html` also holds a saved copy, used until GitHub answers.
- Projects that are not public yet are listed in the `soon` block of `index.html`, with their pictures in `img/`. The real card replaces them once the repo is public.

Made by [M4TDOA](https://github.com/M4TDOA) with [Claude](https://github.com/claude), an AI assistant by Anthropic.

## One look for every site

`ui.css` holds the fonts, spacing, buttons and sections used by this page and by every project site (Passband, Koannecta, AFFIC, Leonida Editor and Village Wand). Change it here and all of them follow. A new site only needs the stylesheet, its own colors on the `<html>` tag, and the **M4TDOA** button with the koala (`class="back"`). `ui.js` shows each project's newest release number.
