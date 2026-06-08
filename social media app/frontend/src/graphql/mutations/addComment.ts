import { gql } from "@apollo/client";

export const ADD_COMMENT = gql`

mutation AddComment(

$postId:ID!

$text:String!

){

addComment(

postId:$postId,

text:$text

){

id

text

createdAt

author{

name

}

}

}

`;