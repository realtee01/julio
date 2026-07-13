const https = require('https');
https.get('https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=500', (res) => {
  console.log(res.statusCode);
});
