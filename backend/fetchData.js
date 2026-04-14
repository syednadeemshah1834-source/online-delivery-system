const mongoose = require('mongoose');
require('dotenv').config();

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fooddash');
    const collections = await mongoose.connection.db.collections();
    const data = {};
    for (const collection of collections) {
      data[collection.collectionName] = await collection.find({}).toArray();
    }
    console.log(JSON.stringify(data, null, 2));
  } catch(e) {
    console.error(e);
  } finally {
    await mongoose.connection.close();
  }
}
run();
