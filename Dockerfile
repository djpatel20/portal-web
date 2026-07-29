FROM node:18.17.0-alpine AS dependencies
WORKDIR /opt/app
COPY package.json ./
RUN yarn install --frozen-lockfile

FROM node:18.17.0-alpine AS builder
WORKDIR /opt/app
COPY . .
COPY --from=dependencies /opt/app/node_modules ./node_modules
RUN yarn build

FROM node:18.17.0-alpine AS runner
WORKDIR /opt/app
ENV NODE_ENV production
COPY --from=builder /opt/app/next.config.js ./
COPY --from=builder /opt/app/public ./public
COPY --from=builder /opt/app/.next ./.next
COPY --from=builder /opt/app/node_modules ./node_modules
COPY --from=builder /opt/app/package.json ./package.json

EXPOSE 3000
CMD ["yarn", "start"]
