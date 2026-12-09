import {v2 as cloudinary} from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();//to read the values from .env file

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,//clodinary access key and secret key are stored in .env file for security purpose
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});
export default cloudinary;