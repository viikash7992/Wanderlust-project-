const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("connected to DB");

    await initDB();
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}

const initDB = async () => {
  await Listing.deleteMany({});

  const normalizedData = initData.data.map(item => ({
    ...item,
    owner : "6994f9c7284dd59a29cebea4",
  }));
  

  await Listing.insertMany(normalizedData);
  console.log("data was initialized");
};

main();
