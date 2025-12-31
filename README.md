# YouTube Blue Video Chrome Extension

A Chrome extension that applies a clean YouTube blue tint to videos with an easy enable/disable toggle. Features a modern dark-themed popup that matches YouTube's aesthetic.

## Features

- **YouTube Blue Tint**: Applies a clean YouTube blue (#0d9bf2) filter to videos
- **No Blur Effects**: Uses direct CSS filters for crisp, clear video quality
- **Smart Style Removal**: Automatically removes inline width/height/left/top styles when enabled
- **Text Protection**: Video titles and metadata remain unaffected and clear
- **Modern UI**: Dark-themed popup matching YouTube's design with rounded corners
- **Persistent Settings**: Your preference is saved across browser sessions
- **Dynamic Support**: Works with dynamically loaded videos on YouTube (SPA navigation)
- **Real-time Toggle**: Instant on/off switching without page refresh

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `youtube-blue-extension` folder

## Usage

1. Click the extension icon in your Chrome toolbar
2. Toggle the "Blue Filter" switch to turn the feature on/off
3. Navigate to any YouTube video to see the blue tint effect
4. Your preference is automatically saved

## Files

- `manifest.json` - Extension configuration (Manifest V3)
- `content.js` - Applies blue filter to videos and removes inline styles
- `popup.html` - Modern dark-themed popup UI
- `popup.js` - Popup logic and state management
- `background.js` - Background service worker for default settings
- `styles.css` - Additional styling (if needed)
- `icon.svg` - SVG icon source file
- `generate-icons.html` - Browser-based icon generator tool
- `generate-icons.js` - Node.js icon generator script

## How it works

The extension uses CSS filters directly on video elements to apply a YouTube blue tint:
- Uses `sepia`, `saturate`, and `hue-rotate` filters for color transformation
- No overlay or blur effects - clean and crisp
- Automatically removes inline positioning styles (width, height, left, top) when enabled
- Protects all text elements (titles, metadata) from being affected
- Watches for dynamically loaded videos using MutationObserver

## Icon Generation

To add icons to your extension:

1. **Quick Method**: Open `generate-icons.html` in your browser and download the three icon sizes
2. **Node.js Method**: Run `node generate-icons.js` (requires `npm install canvas`)
3. Save the files as `icon16.png`, `icon48.png`, and `icon128.png` in the extension folder

See `ICON-GENERATION.md` for detailed instructions.

## Technical Details

- **Manifest Version**: 3
- **Permissions**: `storage`, `activeTab`
- **Host Permissions**: `https://www.youtube.com/*`
- **Content Script**: Runs at `document_end` to ensure DOM is ready
- **Storage**: Uses `chrome.storage.sync` for cross-device sync

## Browser Compatibility

- Chrome (recommended)
- Edge (Chromium-based)
- Other Chromium-based browsers

