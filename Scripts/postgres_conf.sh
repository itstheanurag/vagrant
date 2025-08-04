
#!/bin/bash

# Define your PostgreSQL configuration files
POSTGRESQL_CONF="/etc/postgresql/14/main/postgresql.conf"
PG_HBA_CONF="/etc/postgresql/14/main/pg_hba.conf"

# Ensure the backup directory exists on the VM
BACKUP_DIR="/path/to/backup_directory"
mkdir -p "$BACKUP_DIR"

# Backup the original configuration files
cp "$POSTGRESQL_CONF" "$BACKUP_DIR/postgresql.conf.bak"
cp "$PG_HBA_CONF" "$BACKUP_DIR/pg_hba.conf.bak"

# Configure PostgreSQL to accept connections from the VM's IP address
echo "Configuring PostgreSQL on the VM..."

# Modify postgresql.conf to allow connections from any IP address
sed -i "s/#listen_addresses = 'localhost'/listen_addresses = '*'/" "$POSTGRESQL_CONF"

# Add an entry to pg_hba.conf to allow connections from the VM's IP address
echo "host all all 192.168.33.11/32 md5" >> "$PG_HBA_CONF"

# Restart PostgreSQL on the VM to apply the changes
service postgresql restart

echo "PostgreSQL configuration on the VM completed."
