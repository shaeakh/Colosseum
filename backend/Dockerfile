FROM node:24-alpine

WORKDIR /app

# Install app dependencies without devDependencies and ignoring lifecycle scripts (husky)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

# Copy application code
COPY . .

# Expose server port
EXPOSE 3000

# Container healthcheck
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/v1/health || exit 1

CMD ["npm", "start"]
