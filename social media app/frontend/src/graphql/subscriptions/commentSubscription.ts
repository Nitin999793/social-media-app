import { gql } from "@apollo/client";

export const COMMENT_CREATED_SUBSCRIPTION = gql`

subscription CommentCreated(

$postId:ID!

){

commentCreated(

postId:$postId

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