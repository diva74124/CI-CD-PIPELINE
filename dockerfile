From node :20-alpine
WORKDIR /app
COPY package*.JSON ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["npm", "start"]