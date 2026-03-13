# System Requirements & Setup Checklist

## Hardware Requirements

- **Processor**: Intel i3 or equivalent or higher
- **RAM**: Minimum 2GB (4GB recommended)
- **Storage**: 100MB free space for application and images
- **Display**: Minimum 1024x768 resolution (1366x768 recommended)

## Software Requirements

### Operating System
- [ ] Windows 7 or later (Windows 10/11 recommended)
- [ ] macOS 10.12+
- [ ] Linux (Ubuntu 18.04+, Debian, Fedora, etc.)

### Required: Python

**Check Installation:**
```bash
python --version
```
or
```bash
python3 --version
```

**If not installed:**

**Windows:**
1. Download from [python.org](https://www.python.org/downloads/)
2. Run installer
3. **IMPORTANT**: Check "Add Python to PATH" during installation
4. Restart computer

**macOS:**
```bash
brew install python3
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install python3
```

**Linux (Fedora):**
```bash
sudo dnf install python3
```

### Required: Web Browser

| Browser | Minimum Version | Status |
|---------|---|---|
| Google Chrome | 60+ | ✓ Recommended |
| Mozilla Firefox | 55+ | ✓ Fully Supported |
| Apple Safari | 11+ | ✓ Supported |
| Microsoft Edge | 79+ | ✓ Supported |

**Check your browser version:**
- Click menu (⋮ or ≡) → About [Browser Name]

### Browser Features Required
- [ ] JavaScript enabled
- [ ] Web Audio API support (for sound effects)
- [ ] Local file access permissions
- [ ] Drag and Drop API support

## Pre-Setup Checklist

### System Settings
- [ ] Python is installed and in system PATH
- [ ] At least 100MB free disk space
- [ ] Administrator/sudo access (for installation if needed)
- [ ] Firewall allows localhost connections

### Browser Settings
- [ ] JavaScript is enabled (check browser settings)
- [ ] Cookies/local storage enabled
- [ ] No strict Content Security Policy blocking local scripts
- [ ] Audio permissions enabled
- [ ] Recent browser cache cleared (optional but recommended)

## Application Files Checklist

Required files in the root directory and subdirectories:
- [ ] `index.html` - Main application file
- [ ] `script.js` - Application logic
- [ ] `start.bat` - Windows launcher (Windows only)
- [ ] `start.sh` - Linux/macOS launcher
- [ ] `static/icon/favicon.svg` - Application icon
- [ ] `static/style/styles.css` - Styling
- [ ] `docs/README.md` - Full documentation
- [ ] `docs/QUICKSTART.md` - Quick start guide

## Image Preparation Checklist

For each category of images:
- [ ] Create dedicated folder for each session
- [ ] Rename images to include category keywords
- [ ] Use supported formats (JPG, PNG, GIF, WebP)
- [ ] Compress images (recommended: 2-5MB each)
- [ ] Aim for 50-100 images per session
- [ ] Verify each filename has exactly ONE category name

## Verification Steps

### Step 1: Verify Python
```bash
python3 --version
# Should output: Python 3.x.x or higher
```

### Step 2: Verify Files
Navigate to application folder and verify all files present:
```bash
ls -la
# (or dir on Windows)
```

### Step 3: Test HTTP Server
```bash
python3 -m http.server 8000
# Should output: Serving HTTP on 0.0.0.0 port 8000
```

### Step 4: Test Browser Access
Open browser and navigate to: `http://localhost:8000`

### Step 5: Enable Microphone (if needed for audio)
1. Open browser settings
2. Site permissions → Microphone
3. Allow audio access

## System-Specific Setup

### Windows Specific
- [ ] Visual C++ Redistributable installed (usually pre-installed)
- [ ] Windows Defender not blocking Python execution
- [ ] Network: Inbound connections to localhost allowed

### macOS Specific
- [ ] Xcode Command Line Tools installed
- [ ] Homebrew installed (if using brew for Python)
- [ ] System Integrity Protection not blocking execution

### Linux Specific
- [ ] Python3-dev package installed (if from source)
- [ ] pip3 installed (for any future package needs)
- [ ] User has execute permissions on script files

## Bandwidth & Network

- **Minimum Speed**: 1 Mbps (for local network)
- **No Internet Required**: Application runs entirely locally
- **No Ports to Forward**: Uses only localhost:8000

## Performance Optimization

For best performance:
- [ ] Close other applications
- [ ] Close other browser tabs
- [ ] Clear browser cache
- [ ] Ensure adequate free RAM (>500MB available)
- [ ] Use SSD for image storage if possible

## Accessibility Requirements

- [ ] Monitor supports at least 1024x768 resolution
- [ ] Mouse or trackpad support
- [ ] Keyboard support enabled (Tab navigation)
- [ ] Screen reader compatible (in browser settings)

## Troubleshooting Pre-Check

If having issues, verify:
- [ ] Python is correctly installed: `python3 --version`
- [ ] Application files are not corrupted
- [ ] Browser is up to date
- [ ] JavaScript console shows no errors (F12)
- [ ] File permissions allow read access
- [ ] No antivirus blocking execution

## Setup Completion Certificate

When all items are checked:

```
✓ System requirements met
✓ Python installed and verified
✓ Browser compatible
✓ Application files present
✓ Image folder prepared
✓ Ready to use!
```

## Support

For issues with any of these steps:
1. See QUICKSTART.md for common solutions
2. Check README.md Troubleshooting section
3. Verify browser console (F12) for error messages
4. Test in a different browser if possible

---

**Last Updated**: March 12, 2026
**Minimum Python Version**: 3.6
**Maximum Recommended Images**: 100 per session
**Recommended RAM**: 4GB+
