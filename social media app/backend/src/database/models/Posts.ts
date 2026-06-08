import mongoose from "mongoose";

const PostSchema=

new mongoose.Schema({

text:String,

author:{

type:

mongoose.Schema.Types.ObjectId,

ref:"User"

},

createdAt:{

type:Date,

default:Date.now

}

})

export default mongoose.model(

"Post",

PostSchema

)