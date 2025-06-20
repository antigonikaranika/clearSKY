FROM node:18
RUN apt-get update && apt-get install -y netcat-openbsd
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4001

COPY wait-for-rabbitmq.sh /wait-for-rabbitmq.sh
RUN chmod +x /wait-for-rabbitmq.sh

CMD ["/wait-for-rabbitmq.sh", "rabbitmq", "node", "index.js"]