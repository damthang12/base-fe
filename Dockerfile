FROM node:22.14.0-alpine3.21 as build-deps
RUN apk update && \
    apk add git
WORKDIR /usr/src/app
RUN npm -g install serve
COPY package*.json ./
RUN yarn
COPY . .
ENV NODE_OPTIONS=--max_old_space_size=3072
ARG VITE_APP_MODE
ENV VITE_APP_MODE=$VITE_APP_MODE
RUN yarn build
CMD ["serve", "-s", "dist"]
