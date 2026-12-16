import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    clerkId: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    fullName: {
        type: String,
        required: true
    },
    profilePic:{
        type: String,
        default:" ",
    },
},
{timestamps: true});
//is a member since we have added timestamps: true, mongoose will automatically add createdAt and updatedAt fields to the schema. These fields will store the timestamp of when the document was created and last updated, respectively.
//Created at, updated at will be automatically added by mongoose because of timestamps: true

const User = mongoose.model("user", userSchema)
export default User;
