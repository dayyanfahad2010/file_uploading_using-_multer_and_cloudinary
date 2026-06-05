import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  UserName: String,
  profileImage: String,
  email: {
    type: String,
    required: true,
    unique: true,
  }
},{ 
  timestamps: { createdAt: 'created_at', updatedAt: false } 
});

export const UserModel = mongoose.model("newusers", authSchema);
