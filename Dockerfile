FROM node:20-alpine

WORKDIR /app

# No npm dependencies: the app uses only Node.js built-ins, so the build
# needs no network access beyond pulling this base image.
COPY package.json ./
COPY server ./server
COPY public ./public

# Make the app readable by the unprivileged runtime user regardless of the
# file permissions on the machine that built the image.
RUN chmod -R a+rX /app

ENV NODE_ENV=production \
    PORT=3000

EXPOSE 3000

USER node

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "server/index.js"]
