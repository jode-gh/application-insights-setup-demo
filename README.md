# Azure Application Insights Setup Demo

A demo application showcasing **Azure Application Insights** integration with an Angular frontend and .NET backend. Learn how to instrument your applications for telemetry collection, monitoring, and observability.

## Architecture

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────────────┐
│  Angular 21     │──────▶│  .NET 8 API     │──────▶│  Azure Application      │
│  Frontend       │       │  Backend        │       │  Insights               │
│  (Port 4200)    │       │  (Port 6000)    │       │  (Log Analytics)        │
└─────────────────┘       └─────────────────┘       └─────────────────────────┘
        │                         │
        └─────────────────────────┴──────────▶ Telemetry Collection
```

## Features

- **Backend Telemetry**: .NET SDK with `AddApplicationInsightsTelemetry()`
- **Frontend Telemetry**: `@microsoft/applicationinsights-web` JavaScript SDK
- **Auto Route Tracking**: Automatic page view tracking on navigation
- **CORS Correlation**: End-to-end distributed tracing between frontend and backend
- **Custom Events & Metrics**: Track custom business events and performance metrics

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- VS Code with the [Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
- Azure subscription (for Application Insights resource)

## Getting Started

### 1. Open in Dev Container

1. Clone the repository
2. Open the folder in VS Code
3. When prompted, click **"Reopen in Container"** — or run the command: `Dev Containers: Reopen in Container`
4. Wait for the container to build (this installs all dependencies automatically)

Once complete, you're ready to run the app!

### 2. Deploy Azure Resources

First, configure your Terraform variables in `terraform/terraform.tfvars`:

```hcl
subscription_id     = "your-azure-subscription-id"  # Required
project_name        = "appinsights-demo"            # Optional
resource_group_name = "rg-appinsights-demo"         # Optional
location            = "germanywestcentral"          # Optional
```

> **Note:** The `subscription_id` is required. You can find it in the Azure Portal or by running `az account show --query id -o tsv`.

Then deploy the infrastructure:

```bash
# Login to Azure (required before running Terraform)
az login

cd terraform

# Initialize Terraform
terraform init

# Deploy infrastructure
terraform plan
terraform apply
```

### 3. Configure Connection String

After deployment, get the connection string:

```bash
terraform output connection_string
```

Update the connection string in:
- **Backend**: `src/backend/appsettings.json`
- **Frontend**: `src/frontend/src/app/environments/environment.ts`

### 4. Run the Application

#### Option A: VS Code Launch (Recommended)

Use the **Run and Debug** panel (Ctrl+Shift+D / ⇧⌘D) and select:

| Configuration | Description |
|---------------|-------------|
| **Full Stack** | Launches both backend and frontend with debugging |
| Backend (.NET) | Launches only the .NET API |
| Frontend (Angular) | Launches only the Angular app |

Select "Full Stack" and click the **▶ Start Debugging** button to launch the entire application.

#### Option B: Manual Start

**Backend (.NET)**
```bash
dotnet run --project src/backend
```

**Frontend (Angular)**
```bash
cd src/frontend
npm start
```

> **Note:** Dependencies (`npm install`, `dotnet restore`) are installed automatically when the devcontainer starts.

### 5. Access the Application

- Frontend: http://localhost:4200
- Backend API: http://localhost:6000
- Swagger UI: http://localhost:6000/swagger

## Project Structure

```
src/
├── backend/              # .NET 8 Minimal API
│   ├── Program.cs        # API endpoints & App Insights setup
│   └── appsettings.json  # Configuration
└── frontend/             # Angular 21 SPA
    └── src/app/
        ├── services/
        │   ├── app-insights.service.ts  # App Insights wrapper
        │   └── items.service.ts         # API client
        └── pages/                       # UI components
```

## Application Insights Integration

### Backend (.NET)

```csharp
builder.Services.AddApplicationInsightsTelemetry();
```

### Frontend (Angular)

The `AppInsightsService` provides methods for:
- `trackEvent()` - Custom events
- `trackPageView()` - Page views
- `trackException()` - Error tracking
- `trackMetric()` - Custom metrics
- `trackTrace()` - Log messages

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items (supports `?latency=ms&simulateError=true`) |
| GET | `/api/items/{id}` | Get item by ID |
| POST | `/api/items` | Create new item |

## License

MIT License - see [LICENSE](LICENSE) for details.
