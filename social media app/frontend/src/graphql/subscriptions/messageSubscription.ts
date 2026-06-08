import { gql } from "@apollo/client";

export const MESSAGE_SUBSCRIPTION = gql`

subscription MessageReceived(

$conversationId:ID!

){

messageReceived(

conversationId:$conversationId

){

id

text

createdAt

sender{

id

name

}

}

}

`;