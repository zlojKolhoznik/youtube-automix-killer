# YouTube Automix Killer

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)](manifest.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

A small browser extension that keeps YouTube video links from drifting into automix or playlist playback.

## Why it exists

YouTube sometimes adds a `list` query parameter to video URLs. That can pull playback into an automix or playlist context instead of staying on the video you opened. This extension strips that parameter and keeps the navigation clean.

## Features

- Removes `list` from YouTube URLs automatically
- Runs early at `document_start`
- Re-applies the cleanup during YouTube SPA navigation
- Works as a simple unpacked extension with no build step

## How it works

1. The content script loads on `*.youtube.com`.
2. It inspects the current URL for a `list` parameter.
3. If one is present, the extension removes it and replaces the current location with the cleaned URL.
4. It also listens for `yt-navigate-start` so the same cleanup happens when YouTube changes routes without a full page load.

## Install

### Chrome / Edge

1. Open the extensions page.
2. Turn on Developer mode.
3. Choose Load unpacked.
4. Select this repository folder.

### Firefox

This extension can be loaded in Firefox during development and packaged for permanent use.

#### Temporary load (development)

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on...**.
3. Select `manifest.json` from this repository.
4. Open a YouTube video URL with a `list` parameter and verify it is removed.

Notes:
- Temporary add-ons are removed when Firefox fully restarts.
- After code changes, click **Reload** for the add-on in `about:debugging`.

#### Permanent install (release)

1. Submit the extension to addons.mozilla.org (AMO) for signing.
2. Install the signed package in Firefox.

The current `manifest.json` includes Gecko settings so one codebase works in both Chrome and Firefox.

## Firefox usage guide

1. Install the extension with the temporary or signed flow above.
2. Navigate to any YouTube watch page.
3. If the URL contains `list=...`, the extension immediately removes that parameter.
4. Continue browsing videos normally; the extension also re-checks URLs during YouTube in-page navigation.

## Project files

- [manifest.json](manifest.json) defines the extension metadata and content script match rules.
- [content.js](content.js) contains the URL cleanup logic.
- [LICENSE](LICENSE) contains the MIT license text.

## Privacy

This extension only touches the current YouTube page URL. It does not send data anywhere and does not depend on any external service.

## Development

There is no build step and no package install required. Edit `content.js` or `manifest.json`, then reload the unpacked extension in your browser.

## License

Licensed under the MIT License. See [LICENSE](LICENSE) for details.