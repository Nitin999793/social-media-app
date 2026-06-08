version: "3.9"

services:

  frontend:

    container_name: social_frontend

    build:

      context: ./frontend

      dockerfile: Dockerfile

    ports:

      - "5173:5173"

    volumes:

      - ./frontend:/app

      - /app/node_modules

    environment:

      - CHOKIDAR_USEPOLLING=true

    depends_on:

      - backend

    restart: unless-stopped



  backend:

    container_name: social_backend

    build:

      context: ./backend

      dockerfile: Dockerfile

    ports:

      - "4000:4000"

    volumes:

      - ./backend:/app

      - /app/node_modules

    env_file:

      - ./backend/.env

    depends_on:

      - mongodb

    restart: unless-stopped



  mongodb:

    image: mongo:7

    container_name: social_mongodb

    ports:

      - "27017:27017"

    volumes:

      - mongo_data:/data/db

    restart: unless-stopped



volumes:

  mongo_data: