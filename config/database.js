import mongoose from 'mongoose'
import config from './config.js'

async function connectDB() {
    try {
         await mongoose.connect(config.mongoDBUrl)
         console.log("MongoDB Run Success")
    } catch (error) {
        console.log(error)
    }
  
}


export default connectDB;