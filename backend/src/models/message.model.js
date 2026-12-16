import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
       },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text:{
        type: String,
    },
    image:{
        type:String,
    },
    video:{
        type:String,
    },
}, 
{timestamps: true},
);
//is a member since we have added timestamps: true, mongoose will automatically add createdAt and updatedAt fields to the schema. These fields will store the timestamp of when the document was created and last updated, respectively.
//Created at, updated at will be automatically added by mongoose because of timestamps: true
const Message = mongoose.model("message", messageSchema)

export default Message;