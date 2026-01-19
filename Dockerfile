#---Step 1: Build the Angular App---

#use Node.js to build the app
FROM node:18-alpine AS build

#creating a new folder to work on
WORKDIR /app

#copy package files
COPY package*.json ./

#install dependencies
RUN npm install

#copy project
COPY . .

#app becomes prod ready
RUN npm run build -- --configuration production


#--Step 2: Serve with Nginx--------
  #new server
  FROM nginx:alpine

  #put angular file where Nginx serves websites
  COPY --from=build /app/dist /usr/share/nginx/html

  #port app runs on
  EXPOSE 80

  #start web server
  CMD ["nginx", "-g", "daemon off;"]
