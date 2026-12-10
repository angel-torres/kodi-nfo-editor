# Kodi NFO Editor

A lightweight web-based editor for browsing and editing Kodi `.nfo` XML metadata files on local or network folders.

## Features

- **Directory Tree Browser**: Recursively scans a local or network folder for `.nfo` files and displays them in a collapsible folder tree, hiding empty directories.
- **Dynamic XML Form**: Parses `.nfo` XML files in the browser and renders nested elements and leaf tags as editable form fields.
- **Add New Tags**: Insert new XML elements (with autocomplete suggestions from existing tags plus `artist` and `genre`).
- **Save & Revert**: Saves edits directly back to the `.nfo` file with a standard `<?xml version="1.0" encoding="utf-8" standalone="yes"?>` declaration, or cancels to reload the file from disk.
- **Quick Refresh**: Reloads the directory tree from the active folder without re-entering the path.

## Prerequisites

- [Node.js](https://nodejs.org/) (with `npm`)

## Getting Started

### Option 1: Windows Batch Launcher

Run `start_editor.bat` (double-click or run from a terminal). It installs `express` and `cors`, opens `http://localhost:7852` in your default browser, and starts the server.

### Option 2: Linux Shell Launcher

Make the script executable once, then run it:

```bash
chmod +x start_editor.sh
./start_editor.sh
```

It installs `express` and `cors`, opens `http://localhost:7852` in your default browser (when a graphical display is available), and starts the server.

### Option 3: Manual Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

   (Or run `node server.js` directly.)

3. Open [http://localhost:7852](http://localhost:7852) in your browser.

## Usage

1. Click **Load NFO Files** and enter the full local or network path to your media folder.
2. Expand folders in the sidebar and click any `.nfo` file to open it in the editor.
3. Edit existing tag values or add new entries using the **Add Entry** inputs.
4. Click **Save Changes** to write the updated XML back to disk, or **Cancel** to discard unsaved changes.
5. Use the refresh button (`↻`) in the sidebar header to rescan the currently loaded folder.

## Project Structure

- `server.js` — Express server (port `7852`) serving the frontend and file API (`/api/set-directory`, `/api/files`, `/api/file`)
- `public/index.html` — Single-page frontend UI and XML parser/serializer
- `start_editor.bat` — Windows launcher script
- `start_editor.sh` — Linux launcher script
- `package.json` — Node.js project manifest (`express`, `cors`)

## License

This project is licensed under the [MIT License](LICENSE).
