import { Schema, models, model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
}

const UserSchema = new Schema<IUser>(
    {
        name: { 
            type: String, 
            required: [true, "Name is required"] 
        },
        email: { 
            type: String, 
            required: [true, "ُEmail is required"], 
            unique: true 
        },
        password: { 
            type: String, 
            required: [true, "Password is required"] 
        },
    }, { timestamps: true });

const User = models.User || model<IUser>('User', UserSchema);
export default User;