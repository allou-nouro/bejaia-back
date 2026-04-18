const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO;

  if (!mongoUri) {
    throw new Error("MONGO is missing in environment variables");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};

module.exports = connectDB;
