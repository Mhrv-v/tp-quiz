# QR Check-In Kiosk UI

A simple, elegant kiosk page that displays a rotating QR code. The QR regenerates every 3 minutes and includes a live countdown ring.

## Quick start

Open `index.html` in a modern browser (Chrome/Edge/Firefox). That's it.

- Regeneration cadence: every 3 minutes (180 seconds)
- Shortcut: press `r` to rotate immediately

## Customize

- Title/branding: edit the header and footer in `index.html`
- Styles: tweak colors and layout in `styles.css`
- Rotation interval: change `ROTATION_SECONDS` in `app.js`
- Payload: adjust `generatePayload()` in `app.js` to point at your backend or to embed whatever content you want encoded in the QR.

## Offline use (vendor the QR library)

This project pulls the small `qrcodejs` library from a CDN in `index.html`:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
```

If your kiosk is offline, vendor the file locally:

1. Download `qrcode.min.js` from a trusted source and place it at `vendor/qrcode.min.js`
2. Replace the CDN `<script>` tag in `index.html` with:

```html
<script src="./vendor/qrcode.min.js"></script>
```

## Notes

- The countdown ring shows remaining time. When it reaches zero, a new QR is generated.
- The displayed code id is a readable version of the token id for troubleshooting.
- The app tries to re-render the QR crisply on resize (for different screen sizes).