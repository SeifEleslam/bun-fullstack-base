# Use the official Bun image
FROM oven/bun:latest AS base
WORKDIR /app

# Install dependencies
FROM base AS install
RUN mkdir -p /temp/dev
COPY package.json bun.lock /temp/dev/
RUN cd /temp/dev && bun install

# Final image
FROM base AS release
COPY --from=install /temp/dev/node_modules node_modules
COPY . .

# Environment
ENV NODE_ENV=production
EXPOSE 3000

# Start server
CMD ["bun", "run", "src/server/index.ts"]
