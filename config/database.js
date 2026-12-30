import mongoose from "mongoose";

async function connect() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Da ket noi MongoDB");
}

export { connect };
