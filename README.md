# Virtual Machine Learning Project

This project is a multi-machine development environment for a NestJS-based notes application, using Vagrant to provision separate virtual machines for the database, backend, frontend, and Redis cache. This was made for purely learning about the virtual machines using technologies such as a Vagrant.

## Structure

- **Database Machine**: Runs PostgreSQL.
- **Backend Machine**: Runs the NestJS backend API.
- **Frontend Machine**: Runs the frontend application.
- **Redis Machine**: Runs Redis for caching.

## Features

- Each service runs in its own VM for isolation.
- IP addresses and sensitive configuration are managed via environment variables, not hardcoded in the repository.
- Automated provisioning scripts for installing dependencies and configuring services.

## Usage

1. **Clone the repository**  
   ```bash
   git clone <repo-url>
   cd Virtual\ machine\ learning
   ```

2. **Set environment variables for machine IPs**  
   Example:
   ```bash
export DB_HOST=10.10.10.10
export BACKEND_HOST=10.10.10.11
export FRONTEND_HOST=10.10.10.12
export CACHE_HOST=10.10.10.14
   ```

3. **Start the machines**  
   Navigate to each machine's directory and run:
   ```bash
   vagrant up
   ```

4. **Access the services**  
   - Backend: `http://127.0.0.1:3333`
   - Frontend: `http://127.0.0.1:8000`
   - Database and Redis: via their respective private IPs.

## Environment Variables

All sensitive information and IP addresses are stored in `.env` files and loaded via environment variables.  
**Do not commit `.env` files to version control.**

## Scripts

Provisioning scripts are located in the `scripts` or `Scripts` directories and are automatically executed by Vagrant.

## License

MIT
