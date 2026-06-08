import { gql } from "@apollo/client";

export const NOTIFICATION_SUBSCRIPTION = gql`

subscription{

notificationReceived{

id

message

createdAt

read

}

}

`;