# 1. Use a small, efficient Python image
FROM python:3.12-slim

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy only the requirements first (optimizes build speed)
# (Create a requirements.txt if you have extra libraries like 'requests')
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt

# 4. Copy the project folders into the container
# This matches the structure your Path logic expects
COPY src/ ./src/
COPY data/ ./data/
# COPY emulator.nvram .

# 5. Expose Port 80 (The port your pyth_srvr.py uses)
EXPOSE 80

# 6. Run the server
# We use -u to make sure logs show up in the console immediately
CMD ["python", "-u", "src/pyth_srvr.py"]

# Make the script executable
RUN chmod +x /app/src/nvram.py

# Create a shortcut (symlink) so 'nvram' works from anywhere
RUN ln -s /app/src/nvram.py /usr/local/bin/nvram

