import { gql } from "@apollo/client";

export const GET_COMMENTS = gql`

query Comments(

$postId:ID!

){

comments(

postId:$postId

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