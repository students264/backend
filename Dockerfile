FROM node:latest
WORKDIR /app

# Copy only package files first for better caching
COPY package*.json ./

# Install dependencies (cors, express, etc.)
RUN npm install

# Copy the rest of the app code
COPY . .

EXPOSE 8000

# Start the backend
CMD ["node", "index.js"]
