import mongoose from "mongoose";
//connect to test database
export const connectTestDB = async () => {
  const mongoURI=process.env.MONGO_URI;
  if(!mongoURI){
    throw new Error("MONGO_URI is missing");
  }
  await mangoose.connect(mongoURI,{
    serverSelectionTimeoutMS:10000
  });
  console.log("Test databse coneected")
};

//clear test data
export const clearTestDB=async () => {
    await mongoose.connection.dropDatabase();
};

//disconnect after testing
export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("test database disconnected")
};