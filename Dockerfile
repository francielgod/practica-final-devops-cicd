FROM node:22-alpine

WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

COPY server.js ./

USER node

EXPOSE 3000

CMD ["node", "server.js"]