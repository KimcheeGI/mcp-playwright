FROM mcr.microsoft.com/playwright:v1.60.0-jammy
WORKDIR /app
COPY package.json ./
COPY local-packages ./local-packages
RUN npm install
COPY src ./src
EXPOSE 3000
CMD ["node", "src/server.js"]
