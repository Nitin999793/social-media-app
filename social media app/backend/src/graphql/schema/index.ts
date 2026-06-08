export default `#graphql

type User {

id:ID!

name:String!

email:String!

avatar:String

bio:String

followersCount:Int

followingCount:Int

}


type Comment {

id:ID!

text:String!

createdAt:String!

author:User!

postId:ID!

}


type Post {

id:ID!

text:String!

image:String

createdAt:String!

likesCount:Int!

author:User!

comments:[Comment]

}


type Notification {

id:ID!

message:String!

read:Boolean!

createdAt:String!

}


type Message {

id:ID!

text:String!

createdAt:String!

sender:User!

conversationId:ID!

}


type AuthResponse {

token:String!

user:User!

}


type Query {

posts:[Post]

post(id:ID!):Post

users:[User]

me:User

comments(postId:ID!):[Comment]

notifications:[Notification]

searchUsers(name:String!):[User]

}


type Mutation {

register(

name:String!

email:String!

password:String!

):AuthResponse


login(

email:String!

password:String!

):AuthResponse


createPost(

text:String!

):Post


deletePost(

postId:ID!

):Boolean


likePost(

postId:ID!

):Post


addComment(

postId:ID!

text:String!

):Comment


updateProfile(

name:String

bio:String

avatar:String

):User

}


type Subscription {

postCreated:Post

commentCreated(

postId:ID!

):Comment

notificationReceived:Notification

messageReceived(

conversationId:ID!

):Message

}

`