
# Define the new password for the postgres user
NEW_PASSWORD="password"

# Set the password for the postgres user
echo "Changing password for user postgres..."
sudo -u postgres psql -c "ALTER USER postgres PASSWORD '$NEW_PASSWORD';"

# Create the "notes" database
echo "Creating the 'notes' database..."
sudo -u postgres psql -c "CREATE DATABASE notes;"

echo "Password changed and 'notes' database created."