require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

const update = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');
    
    const admin = await Admin.findOne({ username: 'Aimankhan' });
    if (admin) {
      admin.password = 'aimankhan789';
      await admin.save();
      console.log('Password successfully updated for Aimankhan.');
    } else {
      console.log('User Aimankhan not found. It will be created automatically on next login due to code changes.');
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit(0);
  }
};

update();
