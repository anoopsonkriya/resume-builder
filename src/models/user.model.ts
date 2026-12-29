import { IUser } from "@/types/user.types";
import mongoose, { Document } from "mongoose";
import bcrypt from "bcrypt";

interface UserDocument extends Omit<IUser, '_id'>, Document {
  comparePass(candidatePassword: string): boolean;
}

// new interface -> IUser(except id) + Document(add comparePass method)
// interface userDocument extends IUser, Document

const userSchema = new mongoose.Schema<UserDocument>(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      trim: true,
      required: [true, "Email is required"],
      unique: [true, "Email is already in use"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    mobile: {
      type: String,
      required: [true, "Mobile number is required"],
      unique: [true, "Mobile number is already in use"],
      minLength: [10, "Mobile number must be at least 10 characters long"],
      maxLength: [10, "Mobile number must be at most 10 characters long"],
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre('save', function (): void {
  if (!this.isModified('password')) return
  this.password = bcrypt.hashSync(this.password, 10);
});

userSchema.methods.comparePass = function (candidatePassword: string): boolean {
  return bcrypt.compareSync(candidatePassword, this.password);
}

const UserModel = mongoose.model("User", userSchema);
export default UserModel;
