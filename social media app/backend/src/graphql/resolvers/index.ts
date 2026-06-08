import Post from "../../models/Post";

export default{

Query:{

posts:async()=>{

return await Post.find()

.populate("author")

}

},

Mutation:{

createPost:

async(

_:any,

args:any

)=>{

return await Post.create({

text:args.text

})

}

}

}