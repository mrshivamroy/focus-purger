# Assessment Focus Tab Purger

A lightweight, privacy-first Chrome Extension designed to instantly clear background distractions during online assessments, deep-work sessions, or dense reading. 

## Features
* **Instant Purge:** Closes all background tabs with a single click while preserving your active window.
* **Safe State Restore:** Remembers the URLs of your purged tabs and resurrects them when your work is done.
* **Smart Exclusion List:** Automatically protects essential background environments (like `localhost` or specific documentation domains) from being closed.

## Installation (Developer Mode)
1. Clone or download this repository to your local machine.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Toggle **Developer mode** on in the top right corner.
4. Click **Load unpacked** and select the directory containing this code.

## Usage
Click the 'A' extension icon in your toolbar. Click **Purge Tabs** to clear the background. Click **Restore Tabs** to bring them back. Modify the `safeList` array in `popup.js` to add your own protected keywords.