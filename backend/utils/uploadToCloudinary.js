import {Readable} from "stream";
import cloudinary from "../config/cloudinary.js";
export const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder : 'student-image' },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);//to get the result of the uploaded file, which includes the URL of the uploaded file in cloudinary
                }
            }
        );
        Readable.from(buffer).pipe(uploadStream);
});
};
