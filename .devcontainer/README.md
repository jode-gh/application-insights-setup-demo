# Devcontainer README

## Getting Started with the Development Container

This devcontainer provides a development environment for the Azure Application Insights demo with:

- .NET 8.0 SDK
- Node.js 20 (for Angular frontend)
- Azure CLI
- Terraform CLI
- Essential VS Code extensions

### Prerequisites

- Docker Desktop installed and running
- VS Code with the Dev Containers extension
- Git

### Opening the Project

1. Clone the repository
2. Open VS Code and run the command: `Dev Containers: Reopen in Container`
3. Wait for the container to build

### Available Ports

The following ports are automatically forwarded:
- `6000` - .NET Backend
- `4200` - Angular Frontend

### Troubleshooting

#### Container won't start
- Ensure Docker Desktop is running
- Check that no other containers are using the same ports
- Try rebuilding the container: "Dev Containers: Rebuild Container"

#### Azure authentication issues
- Make sure you're logged into Azure CLI: `az login`
- Verify your Azure credentials have the necessary permissions

### Extensions Included

The devcontainer automatically installs:
- C# and .NET tools
- Angular Language Service
- Terraform language support
- Azure resource management tools