import { gql } from "@apollo/client";

export const GET_PROFILE = gql`

query{

me{

id

name

email

bio

avatar

followersCount

followingCount

}

}

`;