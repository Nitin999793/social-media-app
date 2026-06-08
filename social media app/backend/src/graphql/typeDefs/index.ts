export default `#graphql

type User{

id:ID!

name:String!

email:String!

}

type Post{

id:ID!

text:String!

author:User

createdAt:String

}

type Query{

posts:[Post]

}

type Mutation{

createPost(

text:String!

):Post

}

`