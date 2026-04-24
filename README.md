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

Firefox may need a different packaging flow depending on your version and extension settings.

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