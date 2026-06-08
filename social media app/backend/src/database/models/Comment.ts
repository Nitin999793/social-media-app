import mongoose from "mongoose";

const CommentSchema=

new mongoose.Schema({

text:String,

author:{

type:

mongoose.Schema.Types.ObjectId,

ref:"User"

},

postId:String

})

export default mongoose.model(

"Comment",

CommentSchema

)