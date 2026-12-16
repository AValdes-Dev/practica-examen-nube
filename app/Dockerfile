FROM node:20-alpine

WORKDIR /app

RUN npm init -y && npm install mysql2

COPY index.js .

CMD ["node","index.js"]
