const qrcode = require('qrcode-terminal');

// Replace with your URL or data
const url = 'exp://u.expo.dev/update/4a049a16-b78a-4cd3-8b2d-185388f36b1b ';

// Render the QR code
qrcode.generate(url, { small: true }, (qr) => {
  console.log(qr);
});