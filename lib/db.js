// import mongoose from "mongoose";

// //Function to connect to the mongodb database
// export const connectDB=async()=>{
//     try{
//         mongoose.connection.on('connected',()=>console.log("Database Connected"));
//         await mongoose.connect(`${process.env.MONGODB_URL}/chat-app`)
//     }catch(error){
//         console.log(error);
//     }
// }
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("✅ Database connected")
    );

    await mongoose.connect(`${process.env.MONGO_URI}chat-app`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

export default connectDB;
