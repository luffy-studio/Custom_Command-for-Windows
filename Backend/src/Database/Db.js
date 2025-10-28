require('dotenv').config();

const mongoose = require("mongoose");

const url = process.env.MongoDBurl || process.env.MONGODB_URI || "";

async function connect() {
	if (!url) {
		console.warn('No MongoDB connection string (MongoDBurl / MONGODB_URI) provided. Skipping DB connect.');
		return;
	}
	try {
		await mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
		console.log('MongoDB connected');
	} catch (err) {
		console.error('MongoDB connection error:', err);
	}
}

module.exports = { connect, mongoose };