# QUICKSTART Guide

Get the application running in 2 minutes!

## Prerequisites Checklist

- [ ] Python 3.6+ installed (`python --version` or `python3 --version`)
- [ ] Any modern web browser (Chrome, Firefox, Safari, Edge)
- [ ] Images ready to categorize with folder prepared

## Quick Start

### Windows Users

1. Open the application folder
2. Double-click **`start.bat`**
3. Your browser will automatically open with the application
4. Or manually go to: `http://localhost:8000`

### macOS/Linux Users

1. Open Terminal
2. Navigate to the application folder:
   ```bash
   cd /path/to/interactive-drags
   ```
3. Make the script executable (first time only):
   ```bash
   chmod +x start.sh
   ```
4. Run the script:
   ```bash
   ./start.sh
   ```
5. Open your browser to: `http://localhost:8000`

## Using the Application

1. **Enter two categories** (e.g., "Cats" and "Dogs")
2. **Click "Select Image Folder"** and choose a folder with images
3. **Images must have category names in filenames**:
   - Example: `tabby_cat.jpg` → Cats category
   - Example: `poodle_dog.jpg` → Dogs category
4. **Drag images** from center to category boxes
   - Green ✓ = Correct
   - Red ✗ = Wrong (goes to end of list)
5. **Win when all are categorized!** 🎉

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Server won't start | Check Python is installed: `python3 --version` |
| Port 8000 in use | Edit `start.bat` or `start.sh`, change `8000` to `8001` |
| No images appearing | Rename files to include category names |
| No sound | Check browser volume and enable JavaScript |
| Drag not working | Only drag the large centered image |

## Image Naming Examples

✓ **Good filenames:**
- `cat_sleeping.jpg`
- `dog_playing.png`
- `two_cats.jpg`

✗ **Bad filenames (won't appear):**
- `cat_and_dog.jpg` (ambiguous)
- `animal.jpg` (no category match)
- `tabby.jpg` (no category match)

## Next Steps

For detailed documentation, see **README.md**

Need to stop the server? Press **Ctrl+C** in the terminal/command prompt.

Happy categorizing! 🐱🐶
