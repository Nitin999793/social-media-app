import "dotenv/config";

import express from "express";

import cors from "cors";

import {

ApolloServer

}

from "@apollo/server";

import {

expressMiddleware

}

from "@apollo/server/express4";

import connectDB
from "./database/connection";

import typeDefs
from "./graphql/typeDefs";

import resolvers
from "./graphql/resolvers";

async function start(){

await connectDB()

const app=express()

const server=

new ApolloServer({

typeDefs,

resolvers

})

await server.start()

app.use(

"/graphql",

cors(),

express.json(),

expressMiddleware(server)

)

app.listen(

process.env.PORT,

()=>{

console.log(

"server running"

)

}

)

}

start()