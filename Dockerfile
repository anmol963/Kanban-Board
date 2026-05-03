# Step 1: Use nginx base image
FROM nginx:alpine

# Step 2: Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Step 3: Copy your project files into nginx folder
COPY . /usr/share/nginx/html

# Step 4: Expose port
EXPOSE 80

# Step 5: Start nginx
CMD ["nginx", "-g", "daemon off;"]