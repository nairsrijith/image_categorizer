# Interactive Image Categorizer

A web-based application for categorizing images into two distinct categories using drag-and-drop functionality. Users can select categories, load images from a folder, and drag images to the corresponding category boxes with real-time feedback.

## Features

- **Category Selection**: Define two distinct and opposite categories
- **Image Loading**: Select a folder containing images to categorize
- **Image Carousel**: Browse images with a horizontal carousel layout
- **Drag and Drop**: Drag the centered image to category boxes
- **Real-time Feedback**:
  - ✓ Green checkmark overlay for correct placements
  - ✗ Red cross overlay for incorrect placements
  - Sound effects for correct, incorrect, and completion
- **Image Filtering**: Automatically excludes images that match both categories
- **Congratulations Modal**: Celebratory message with applause sound when all images are correctly categorized
- **Reset Functionality**: Start a new game with confirmation dialog

## Prerequisites

### System Requirements

- **Operating System**: Windows, macOS, or Linux
- **Python**: Version 3.6 or higher
- **Browser**: Any modern web browser (Chrome, Firefox, Safari, Edge)
  - JavaScript must be enabled
  - Web Audio API support (for sound effects)

### Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 60+ | ✓ Fully Supported |
| Firefox | 55+ | ✓ Fully Supported |
| Safari | 11+ | ✓ Fully Supported |
| Edge | 79+ | ✓ Fully Supported |

## Installation & Setup

### Step 1: Get the Application Files

Option A: Clone from repository (if available)
```bash
git clone <repository-url>
cd interactive-drags
```

Option B: Download files manually
Ensure you have these files in the same directory:
- `index.html`
- `script.js`
- `static/icon/favicon.svg`
- `static/style/styles.css`

### Step 2: Verify Python Installation

Check if Python is installed:
```bash
python --version
# or
python3 --version
```

If Python is not installed:
- **Windows**: Download from [python.org](https://www.python.org/) and run the installer
- **macOS**: Install via Homebrew: `brew install python3`
- **Linux**: `sudo apt-get install python3` (Ubuntu/Debian) or equivalent for your distribution

### Step 3: No Additional Dependencies

This application is a pure HTML/CSS/JavaScript web application with no external dependencies. It uses only built-in browser APIs (Web Audio API for sounds).

## Running the Application

### On Windows

1. Open File Explorer
2. Navigate to the application folder
3. Create a new text file and name it `start.bat`
4. Right-click `start.bat` and select "Edit"
5. Paste the following content:
```batch
@echo off
cd /d "%~dp0"
python -m http.server 8000
pause
```
6. Save the file
7. Double-click `start.bat` to start the server
8. Open your browser and go to: `http://localhost:8000`

### On macOS/Linux

1. Open Terminal
2. Navigate to the application folder:
```bash
cd /path/to/interactive-drags
```
3. Start the HTTP server:
```bash
python3 -m http.server 8000
```
4. Open your browser and go to: `http://localhost:8000`

### Alternative: Using Any Browser to Open Directly

Simply double-click `index.html` to open it in your default browser. However, folder selection may have limitations due to browser security restrictions.

## Usage Guide

### Step 1: Define Categories

1. Enter the first category name (e.g., "Cats")
2. Enter the second category name (e.g., "Dogs")
3. The category boxes and carousel will automatically appear

### Step 2: Select Image Folder

1. Click "Select Image Folder"
2. Browse to a folder containing images
3. Select the folder (supported formats: JPG, PNG, GIF, WebP, etc.)
4. Images are automatically filtered:
   - Only images matching exactly one category are included
   - Images with both category names are excluded for clarity

### Step 3: Categorize Images

1. The first image appears in the center of the carousel (large size)
2. Other available images appear on the left and right (smaller size)
3. **To change the centered image**:
   - Click on the left or right smaller image
   - Use the navigation arrows (‹ and ›)

4. **To categorize an image**:
   - Drag the centered image to the appropriate category box above
   - Green checkmark (✓) = Correct placement
   - Red cross (✗) = Incorrect placement (image moves to end of list)

5. **Sound Effects**:
   - Correct placement: Pleasant chime sound
   - Incorrect placement: Buzzer sound
   - Game completion: Applause sound (multi-frequency celebration)

### Step 4: Complete the Game

Once all images are correctly categorized:
- A congratulations modal appears with a trophy emoji
- Applause sound plays
- Click "Start New Game" to reset and play again
- Or click "Reset" button to clear everything

## Preparing Your Image Folder

### Naming Convention

Images should have category names in their filenames:

**Good Examples:**
- `tabby_cat.jpg` → Goes to "Cats" category
- `poodle_dog.png` → Goes to "Dogs" category
- `persian_cat.jpg` → Goes to "Cats" category

**Problematic Examples:**
- `cat_and_dog.jpg` → EXCLUDED (matches both categories)
- `kitten.jpg` → EXCLUDED (doesn't match either category)
- `fluffy.jpg` → EXCLUDED (doesn't match either category)

### Image Format Support

All standard web image formats are supported:
- `*.jpg`, `*.jpeg`
- `*.png`
- `*.gif`
- `*.webp`
- `*.bmp`

### Recommended Folder Structure

```
my_game_folder/
├── index.html
├── script.js
├── static/
│   ├── icon/
│   │   └── favicon.svg
│   └── style/
│       └── styles.css
└── images/
    ├── cat1.jpg
    ├── cat2.png
    ├── dog1.jpg
    └── dog2.jpeg
```

## Troubleshooting

### Issue: "Address already in use" Error

**Problem**: Port 8000 is already in use

**Solution**:
- Windows: Change port in `start.bat`: Replace `8000` with `8001` (or any unused port)
- macOS/Linux: Kill the process or use a different port:
```bash
# Try a different port
python3 -m http.server 8001

# Or kill the process using port 8000
lsof -ti:8000 | xargs kill -9
```

### Issue: No Sound Effects

**Problem**: Sound effects are not playing

**Diagnosis**:
- Check if browser volume is muted
- Check if browser has microphone/audio permissions enabled
- Verify JavaScript is enabled
- Try a different browser

**Solution**:
- Enable audio in browser settings
- Check browser console (F12) for errors
- Allow microphone permissions if prompted

### Issue: Images Not Appearing

**Problem**: Selected folder is empty or images not loading

**Causes**:
- No images in folder
- Images don't have category names in filenames
- All images match both categories (ambiguous names)

**Solution**:
- Rename image files to include category keywords: `category_name_xxx.jpg`
- Ensure exactly one category name per image
- Check file types are supported formats

### Issue: Drag and Drop Not Working

**Problem**: Unable to drag images to category boxes

**Possible Causes**:
- Only the centered image can be dragged
- Browser doesn't support drag-and-drop
- JavaScript is disabled

**Solution**:
- Make sure you're dragging the large centered image
- Enable JavaScript in browser settings
- Try a different browser
- Check browser console for errors

### Issue: Application Runs Slowly

**Problem**: Slow image loading or responsiveness

**Causes**:
- Very large image files (>10MB each)
- Too many images at once (>100)

**Solution**:
- Compress images to ~2-5MB each
- Limit folder to 50-100 images
- Clear browser cache (Ctrl+Shift+Delete)
- Close other browser tabs/applications

### Issue: Cannot Select Folder on Windows

**Problem**: File picker doesn't open or folder not selectable

**Solution**:
- Run application through HTTP server, not file:// protocol
- Use the steps in "Running the Application" section
- Try a different browser

## Security & Privacy

- **No Data Collection**: Application runs entirely locally
- **No Internet Required**: Works completely offline
- **No Server Upload**: Images are processed in your browser only
- **No Cookies/Tracking**: No personal data stored

## Performance Tips

1. **Optimize Images**:
   - Compress images to reduce file size
   - Recommended: 2-5MB per image
   - Resize to 1000x1000px or smaller

2. **Organize Folders**:
   - Keep images in dedicated folders
   - 50-100 images per session recommended

3. **Browser Optimization**:
   - Close unnecessary tabs
   - Clear browser cache periodically
   - Use fresh browser session for large batches

## File Structure Explained

```
interactive-drags/
├── index.html              # Main HTML structure
├── script.js               # Application logic and Web Audio API
├── static/
│   ├── icon/
│   │   └── favicon.svg     # Application icon
│   └── style/
│       └── styles.css      # Styling and layout
└── README.md               # This documentation
```

### Key Technologies

- **HTML5**: Page structure with semantic elements
- **CSS3**: Responsive design and animations
- **JavaScript (ES6+)**: Game logic and interactivity
- **Web Audio API**: Sound effects generation
- **Drag and Drop API**: Image categorization interface
- **File API**: Image folder selection

## Distributing to Others

### Creating a Package

1. Create a folder called `ImageCategorizer` or similar
2. Copy these files and folders into the folder:
   - `index.html`
   - `script.js`
   - `static/` (with icon/ and style/ subdirectories)
   - `README.md`
3. Create a `start.bat` (Windows) or `start.sh` (macOS/Linux)
4. Zip the folder

### Share with Others

1. Send the zip file or folder
2. Include these instructions:
   - Unzip the folder
   - Ensure Python 3.6+ is installed
   - Run `start.bat` (Windows) or `python3 -m http.server 8000` (macOS/Linux)
   - Open `http://localhost:8000` in browser

## Support & Feedback

For issues or feature requests, check the console for error messages (F12 in browser).

## License

This application is provided as-is for personal use.

## Version History

- **v1.0** - Initial Release
  - Category selection
  - Image carousel with drag-and-drop
  - Real-time visual feedback
  - Sound effects
  - Image filtering
  - Congratulations modal

---

**Last Updated**: March 12, 2026
**Browser Tested**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
