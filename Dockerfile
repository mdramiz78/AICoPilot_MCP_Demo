# Use the official Playwright image which includes browsers and required dependencies
FROM mcr.microsoft.com/playwright:latest

# Create app directory
WORKDIR /usr/src/app

# Copy package files and install dependencies first for better caching
COPY package.json package-lock.json* ./
RUN npm ci --silent

# Copy the rest of the repository
COPY . .

# Ensure playwright browsers are available (image usually has them, this is a no-op if already present)
RUN npx playwright install --with-deps || true

# Default command runs the Playwright tests
CMD ["npm", "test"]
