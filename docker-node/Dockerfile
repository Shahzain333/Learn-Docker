FROM ubuntu 

RUN apt-get update
RUN apt-get install -y curl
RUN curl -sL https://deb.nodesource.com/setup_16.x | bash - 
RUN apt-get upgrade -y
RUN apt-get install -y nodejs
# FROM node

# Yeh batae ga isky neechy ka sara code app ky andr run kro
WORKDIR /app
#COPY source destination
COPY package.json package.json
COPY package-lock.json package-lock.json

#RUN cd app && npm install

RUN npm install

COPY main.js main.js

#Its mean sb uthao project sy
# COPY . . 

ENTRYPOINT [ "node", "main.js" ]