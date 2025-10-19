FROM node:18-alpine

# 1) Work dir
WORKDIR /app

# 2) Copy manifest and install deps (faster layer caching)
COPY package.json package-lock.json* ./
RUN npm install --production

# 3) Prisma schema + env (make DATABASE_URL visible at build-time)
COPY prisma ./prisma
# If you prefer to COPY .env instead, you can do: COPY .env ./
ENV DATABASE_URL="file:./prisma/dev.db"

# 4) Generate client + create DB schema at build time
RUN npx prisma generate && npx prisma db push

# 5) Copy the rest and build Next.js
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
