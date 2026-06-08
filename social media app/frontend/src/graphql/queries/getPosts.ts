import { gql } from "@apollo/client";

export const GET_POSTS = gql`

query GetPosts{

posts{

id

text

image

likesCount

createdAt

author{

id

name

avatar

}

}

}

`;