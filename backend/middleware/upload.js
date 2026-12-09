import path from 'path';
import multer from 'multer';
const storage = multer.memoryStorage();//store the file in memory as a buffer

const filefilter = (req, file, cb) => {
    const allowed = ['.jpeg', '.jpg', '.png','.gif','.pdf'];
    if(allowed.includes(path.extname(file.originalname).toLowerCase())){
        cb(null, true);
    } else {
        cb(new Error('Invalid file type'), false);//only allow jpeg, jpg, png file that is the code
    }
};
const upload = multer({ 
    storage:storage,
     fileFilter: filefilter ,
    limits: { fileSize: 1024 * 1024 * 2 } // 2 MB limit
});
export default upload;