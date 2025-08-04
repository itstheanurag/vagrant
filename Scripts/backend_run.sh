#!/bin/bash

# Define the service unit file path for the backend
BACKEND_SERVICE_FILE="/etc/systemd/system/backend.service"


# Define the working directory for the backend
BACKEND_DIR="/var/www"
BACKEND_START_COMMAND="yarn start"

# Check if the service file already exists for the backend
if [ -f "$BACKEND_SERVICE_FILE" ]; then
    echo "Service file '$BACKEND_SERVICE_FILE' already exists. Exiting..."
    exit 1
fi

# Create the systemd service unit file for the backend
cat <<EOF | sudo tee "$BACKEND_SERVICE_FILE" > /dev/null
[Unit]
Description=Backend Service
After=network.target

[Service]
User=$USERNAME
WorkingDirectory=$BACKEND_DIR
ExecStart=$BACKEND_START_COMMAND
Restart=always

[Install]
WantedBy=multi-user.target
EOF


# Enable and start the backend service
sudo systemctl enable backend.service
sudo systemctl start backend.service
