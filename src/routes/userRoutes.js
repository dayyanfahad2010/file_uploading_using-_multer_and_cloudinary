import express from "express";
import { uploadImage } from "../controllers/userControllers.js";
import multer, { diskStorage } from "multer"
import path from 'path'

const userRoutes = express.Router();

const storage = diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(process.cwd(), "src/uploads"))
    },

    filename: (req, file, cb) => {
        cb(null, `${Date.now()}_${file.originalname}`)
    }
})

const upload = multer({ storage })

userRoutes.post("/",upload.single("profileImage"), uploadImage);

export default userRoutes;
