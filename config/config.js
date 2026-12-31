import dotenv from 'dotenv'
dotenv.config();
const config = {
    port:process.env.PORT||9000,
    mongoDBUrl:process.env.MONGODBURL || "",
    jwtSecret:process.env.JWT_SECRET    || "",
}
export default config;