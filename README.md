# YouTube Blue Video Chrome Extension

A Chrome extension that makes YouTube videos appear blue with an enable/disable toggle.

## Features

- Applies a blue filter to YouTube videos
- Easy enable/disable toggle via extension popup
- Persists your preference across browser sessions
- Works with dynamically loaded videos on YouTube

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `youtube-blue-extension` folder

## Usage

1. Click the extension icon in your Chrome toolbar
2. Toggle the "Enable Blue Filter" switch to turn the feature on/off
3. Navigate to any YouTube video to see the effect

## Files

- `manifest.json` - Extension configuration
- `content.js` - Script that applies the blue filter to videos
- `popup.html/js` - Extension popup UI
- `background.js` - Background service worker
- `styles.css` - Additional styling (if needed)

## How it works

The extension uses CSS filters to modify the appearance of YouTube videos. It targets video elements and applies a blue tint using CSS filter properties like `hue-rotate` and `saturate`.

## Note

You'll need to create icon files (icon16.png, icon48.png, icon128.png) or remove the icon references from manifest.json if you don't have icons yet.

