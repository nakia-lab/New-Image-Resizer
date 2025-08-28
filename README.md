# Image Resizer & Background Remover

A modern, feature-rich web application for resizing images and removing backgrounds with a beautiful purple theme.

## Features

### 🖼️ Image Processing
- **Upload Images**: Drag & drop or click to browse
- **Resize Images**: Custom width and height with aspect ratio maintenance
- **Background Removal**: Remove backgrounds with adjustable tolerance
- **Multiple Formats**: Export as PNG, JPEG, or WebP
- **Quality Control**: Adjustable compression quality

### 🎨 User Interface
- **Modern Design**: Beautiful purple gradient theme
- **Responsive Layout**: Works on desktop and mobile devices
- **Real-time Preview**: See changes instantly
- **Drag & Drop**: Easy file upload
- **Image Gallery**: Save and manage processed images

### 💾 Save & Export
- **Download**: Save processed images to your device
- **Gallery**: Store up to 20 processed images locally
- **Image Info**: View dimensions, format, quality, and file size

## How to Use

### 1. Upload an Image
- Click the upload area or drag and drop an image file
- Supported formats: JPG, PNG, GIF, WebP

### 2. Adjust Settings
- **Resize Settings**:
  - Set custom width and height in pixels
  - Check "Maintain Aspect Ratio" to preserve proportions
- **Background Removal**:
  - Check "Remove Background" to enable
  - Adjust tolerance slider (0-100) for better results
- **Output Settings**:
  - Choose format: PNG, JPEG, or WebP
  - Set quality (1-100%)

### 3. Process Image
- Click "Process Image" to apply your settings
- View the result in the preview area

### 4. Save or Download
- **Download**: Click "Download Image" to save to your device
- **Save to Gallery**: Click "Save to Gallery" to store locally
- **Reset**: Click "Reset" to start over

### 5. Gallery
- View saved images in the gallery section
- Click any saved image to load it back for editing
- Images are stored in your browser's local storage

## Background Removal Tips

The background removal feature works best with:
- Images with solid color backgrounds
- High contrast between subject and background
- Clear edges around the main subject

**Tolerance Settings**:
- **Low (0-30)**: Removes only very similar colors
- **Medium (30-60)**: Good for most images
- **High (60-100)**: Removes more colors, may affect subject

## Technical Details

- **Pure JavaScript**: No external dependencies
- **Canvas API**: For image processing
- **Local Storage**: For saving gallery images
- **Responsive Design**: Works on all screen sizes
- **Modern CSS**: Gradients, animations, and smooth transitions

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## File Structure

```
Image Resizer/
├── index.html          # Main HTML file
├── styles.css          # CSS styles with purple theme
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Getting Started

1. Download all files to a folder
2. Open `index.html` in your web browser
3. Start uploading and processing images!

## Features in Detail

### Image Resizing
- Maintains aspect ratio automatically
- Custom dimensions in pixels
- Real-time preview of changes
- High-quality scaling

### Background Removal
- Color-based background detection
- Adjustable tolerance for fine-tuning
- Preserves image quality
- Works with various background colors

### Export Options
- **PNG**: Lossless, supports transparency
- **JPEG**: Smaller file size, no transparency
- **WebP**: Modern format, good compression
- Quality control for all formats

### Gallery System
- Stores up to 20 processed images
- Persistent across browser sessions
- Click to reload for further editing
- Automatic cleanup of old images

## Troubleshooting

**Image won't upload?**
- Check file format (JPG, PNG, GIF, WebP)
- Ensure file size is reasonable (< 10MB)

**Background removal not working?**
- Try adjusting the tolerance slider
- Ensure good contrast between subject and background
- Use images with solid color backgrounds

**Gallery not showing?**
- Check if local storage is enabled in your browser
- Try refreshing the page

## Future Enhancements

Potential features for future versions:
- Batch processing
- Advanced background removal algorithms
- Image filters and effects
- Cloud storage integration
- Social media sharing

---

**Enjoy using your Image Resizer & Background Remover!** 🎉 
