FROM node:20

WORKDIR /app

RUN npm install -g pnpm

COPY package.json ./
RUN pnpm install

COPY . .

RUN npx prisma generate --schema=./src/infra/prisma/schema.prisma

EXPOSE 5000

CMD ["pnpm", "dev"]