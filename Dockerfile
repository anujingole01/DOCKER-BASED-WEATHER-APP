# Step 1: Use the official lightweight Nginx image
FROM nginx:latest

# Step 2: Copy the static frontend files to Nginx's public deployment folder
COPY . /usr/share/nginx/html

# Step 3: Expose port 80 inside the container
EXPOSE 80
