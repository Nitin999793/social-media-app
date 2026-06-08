import { gql } from "@apollo/client";

export const CREATE_POST = gql`

mutation CreatePost(

$text:String!

){

createPost(

text:$text

){

id

text

createdAt

author{

id

name

}

}

}

`;