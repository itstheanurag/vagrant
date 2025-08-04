#!/bin/bash

# Define the service unit file path
SERVICE_FILE="/etc/systemd/system/frontend.service"

# Define the working directory
FRONTEND_DIR="/var/www"
FRONTEND_START_COMMAND="yarn start"

# Check if the service file already exists
if [ -f "$SERVICE_FILE" ]; then
    echo "Service file '$SERVICE_FILE' already exists. Exiting..."
    exit 1
fi

# Create the systemd service unit file
cat <<EOF | sudo tee "$SERVICE_FILE" > /dev/null
[Unit]
Description=Frontend Service
After=network.target

[Service]
User=$USERNAME
WorkingDirectory=$FRONTEND_DIR
ExecStart=$FRONTEND_START_COMMAND
Restart=always

[Install]
WantedBy=multi-user.target
EOF

# Enable and start the service
sudo systemctl enable frontend.service
sudo systemctl start frontend.service

