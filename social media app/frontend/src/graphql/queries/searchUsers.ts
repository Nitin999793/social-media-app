import { gql } from "@apollo/client";

export const SEARCH_USERS = gql`

query SearchUsers(

$name:String!

){

searchUsers(

name:$name

){

id

name

avatar

}

}

`;