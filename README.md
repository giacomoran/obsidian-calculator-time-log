# Time Log Calculator

A simple Obsidian plugin to quickly calculate time durations and copy formatted time log entries to your clipboard.

**Author**: Built by Claude Code

## What it does

This plugin helps you track billable hours and log time for clients. Open the calculator from the command palette, enter start and end times, and get a formatted string copied to your clipboard.

### Features

-   **Quick input modal**: Opens at the top of the screen (command palette style)
-   **Simple time entry**: Type times in HH:mm format (e.g., "16:30", "9:00")
-   **Smart rounding**: Automatically rounds to the nearest 15 minutes
-   **Instant copy**: Copies formatted string to clipboard with one keystroke
-   **Overnight support**: Handles time spans across midnight (e.g., 23:00 to 01:00)

### Example

Input: `16:30` → `17:45`
Output (copied to clipboard): `16:30-17:45 (1.25h): `

You can then paste this into your notes and add a description of what you worked on.

### Keyboard shortcuts

-   **Enter**: Calculate and copy to clipboard
-   **Tab**: Navigate between input fields
-   **Esc**: Close the modal

## How to use

1. Open the command palette (Cmd+P on Mac, Ctrl+P on Windows/Linux)
2. Type "Time Log Calculator" and press Enter
3. Enter start time (e.g., "16:30")
4. Press Tab to move to end time field
5. Enter end time (e.g., "17:45")
6. Press Enter to calculate and copy
7. The formatted string is now in your clipboard: `16:30-17:45 (1.25h): `

## Installation

### From this repository

1. Download the latest release
2. Extract `main.js`, `manifest.json`, and `styles.css`
3. Copy them to `<your-vault>/.obsidian/plugins/time-log-calculator/`
4. Reload Obsidian
5. Enable "Time Log Calculator" in Settings → Community plugins

### For development

```bash
# Clone the repository
git clone <this-repo-url>

# Install dependencies
npm install

# Start development build (watches for changes)
npm run dev

# Production build
npm run build
```

## Rounding logic

Durations are rounded to the nearest 15-minute increment:

| Input       | Raw duration | Rounded  | Result |
| ----------- | ------------ | -------- | ------ |
| 16:30-17:50 | 80 minutes   | 5 blocks | 1.25h  |
| 09:00-10:30 | 90 minutes   | 6 blocks | 1.5h   |
| 14:00-14:07 | 7 minutes    | 0 blocks | 0h     |
| 14:00-14:08 | 8 minutes    | 1 block  | 0.25h  |

Each 15-minute block = 0.25 hours

## Technical details

Built with TypeScript and the Obsidian Plugin API. The codebase is organized following Obsidian's best practices:

-   `src/main.ts` - Plugin entry point (minimal)
-   `src/ui/TimeLogModal.ts` - Modal UI component
-   `src/utils/timeCalculator.ts` - Time validation and calculation logic
-   `styles.css` - Modal positioning and styling

## License

MIT

## Support

For issues or feature requests, please open an issue on GitHub.
