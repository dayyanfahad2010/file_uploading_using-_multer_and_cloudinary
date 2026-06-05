import dotenv from "dotenv";
import mongoose from "mongoose";
import multer, { diskStorage } from "multer";
import path from "path";
import cloudinary from "../config/cloudinary.js";
import { UserModel } from "../models/userModel.js";

dotenv.config();

export const uploadImage = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({
        status: false,
        message: "Image is required",
      });
    }
    console.log(file);
    
    const cloudResponse = await cloudinary.uploader.upload(file.path, {
      folder: "users",
    });
    
    const user = await UserModel.create({
      name,
      email,
      profileImage: cloudResponse.secure_url,
    });
    
    res.status(201).json({
      status: true,
      message: "User created successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};
