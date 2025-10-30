# Use a small Node.js base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy only package files first (for caching)
COPY package*.json ./

# Install dependencies (using npm install instead of npm ci)
# This works even if package-lock.json is missing
RUN npm install --omit=dev

# Copy the rest of the project files
COPY . .

# Expose backend port
EXPOSE 5000

# Start the backend
CMD ["npm", "start"]
