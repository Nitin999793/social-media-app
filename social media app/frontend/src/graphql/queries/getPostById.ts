import { gql } from "@apollo/client";

export const GET_POST = gql`

query GetPost(

$id:ID!

){

post(

id:$id

){

id

text

createdAt

likesCount

author{

name

avatar

}

comments{

id

text

}

}

}

`;