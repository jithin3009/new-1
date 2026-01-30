FROM node:22.13.0-slim 

ARG branch=main

WORKDIR /usr/src/app

#COPY appdataconfig ./
COPY files ./

RUN npm i

RUN npm run build

WORKDIR /usr/src/app

RUN npm install -g serve
 
 
  
CMD ["serve", "-s", "dist", "-l", "3000"]

EXPOSE 3000
