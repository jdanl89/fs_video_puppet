# FS Video Puppet

Automates refreshing and clearing the FS video preview using Puppeteer. This script launches a browser, navigates to a specified URL, interacts with video controls, and repeats the process at a configurable interval. Each run uses a fresh browser profile and cleans up after itself.

## Features
- Opens a browser to a specified URL
- Clicks play and fullscreen buttons on a video player (selectors customizable)
- Keeps the browser open for a set interval, then closes and repeats
- Uses a new browser profile for each run and deletes it after use
- All main parameters are configurable via command-line arguments

## Requirements
- Node.js (v18 or newer recommended)
- npm

## Installation
1. Clone or download this repository.
2. Install dependencies:
   ```sh
   npm install
   ```

## Usage

### Command-Line Arguments

```
node index.js <url> [interval_in_seconds] [playButtonSelector] [videoSelector] [fullscreenButtonSelector]
```

Or using npm:

```
npm start -- <url> [interval_in_seconds] [playButtonSelector] [videoSelector] [fullscreenButtonSelector]
```

#### Arguments
- `<url>` (**required**): The URL to open in the browser.
- `[interval_in_seconds]` (optional): How long (in seconds) to keep the browser open before closing and repeating. Defaults to `285` seconds (4 minutes 45 seconds).
- `[playButtonSelector]` (optional): CSS selector for the play button. Defaults to `'div.fs-player a.overlay-play-button'`.
- `[videoSelector]` (optional): CSS selector for the video element. Defaults to `'div.fs-player video'`.
- `[fullscreenButtonSelector]` (optional): CSS selector for the fullscreen button. Defaults to `'div.fs-player button.fullscreenButton'`.

#### Example

```
node index.js https://example.video.url
```

Or with custom interval:
```
node index.js https://example.video.url 270
```

Or with custom selectors:

```
node index.js https://example.video.url 300 '.play-btn' 'video#main' '.fullscreen-btn'
```

## How It Works
- The script creates a temporary browser profile for each run in the `tmpProfiles` directory.
- It launches Chrome/Chromium using Puppeteer, navigates to the given URL, and interacts with the video player using the provided selectors.
- The browser remains open for the specified interval, then closes.
- The temporary profile folder is deleted after each run to ensure a fresh state.
- The process repeats indefinitely.

## Customization
- You can change the default selectors or interval by passing them as arguments.
- The script logs errors if selectors are not found or if cleanup fails, but continues running.

## License
ISC

## Author
jdanl89
