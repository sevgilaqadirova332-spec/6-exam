import multer from "multer";
import { extname } from "path";
const storage = multer.diskStorage({
    destination: "./upload/images",
    filename: (req, file, cb) => {
        const uniqueName = file.fieldname + "_" + Date.now();
        const ext = extname(file.originalname);
        cb(null, `${uniqueName}${ext}`);
    },
});
export const upload = multer({ storage });
//# sourceMappingURL=multer.js.map