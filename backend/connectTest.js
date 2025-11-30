require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
  try {
    const uri = process.env.MONGO_URI;
    console.log('MONGO_URI present:', !!uri);
    // Use createConnection to isolate and show clearer errors
    const conn = await mongoose.createConnection(uri);
    console.log('Connected ok');
    await conn.close();
  } catch (err) {
    console.error('Connect test error (message):', err && err.message ? err.message : err);
    console.error('Full error object:');
    console.error(err);
    process.exit(1);
  }
})();
