# QR Code Kiosk

A beautiful, elegant, and modern QR code kiosk interface that generates a new QR code every 3 minutes.

## Features

✨ **Modern Design**: Clean, professional interface with beautiful gradients and animations
🔄 **Auto-refresh**: QR codes automatically regenerate every 3 minutes
⏱️ **Live Timer**: Countdown display showing time until next QR code
📱 **Responsive**: Works perfectly on all device sizes
🎨 **Elegant Animations**: Smooth transitions and visual feedback
🔧 **Interactive**: Click to refresh and keyboard shortcuts

## How to Use

1. **Open the Application**: Simply open `index.html` in any modern web browser
2. **View QR Code**: The kiosk will display a QR code that refreshes every 3 minutes
3. **Scan**: Users can scan the QR code with their mobile devices
4. **Monitor**: Watch the countdown timer to know when the next code will appear

## Interactive Features

- **Click to Refresh**: Click on the QR code area to manually refresh
- **Keyboard Shortcuts**:
  - Press `R` to refresh the QR code
  - Press `Space` to reset the timer
- **Visual Feedback**: Timer changes color and pulses when running low

## Technical Details

- **QR Code Library**: Uses QRCode.js for reliable QR code generation
- **Timer**: 3-minute countdown with visual feedback
- **Unique Codes**: Each QR code contains a timestamp and random identifier
- **Responsive Design**: CSS Grid and Flexbox for optimal layout
- **Modern CSS**: Backdrop filters, gradients, and smooth animations

## File Structure

```
├── index.html      # Main HTML file
├── styles.css      # CSS styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

You can easily customize the kiosk by modifying:

- **Timer Interval**: Change the `interval` value in `script.js` (currently 3 minutes)
- **Colors**: Modify the CSS variables and gradients in `styles.css`
- **QR Code Size**: Adjust the width and height in the `generateQRCode()` method
- **Animations**: Modify or disable animations in the CSS and JavaScript files

## Deployment

This is a static web application that can be deployed to any web server or hosting service:

- **Local Development**: Open `index.html` directly in a browser
- **Web Server**: Upload files to any web server
- **CDN**: Deploy to services like Netlify, Vercel, or GitHub Pages

## License

This project is open source and available under the MIT License.

---

**Enjoy your beautiful QR code kiosk! 🎯✨**