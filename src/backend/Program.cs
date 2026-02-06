var builder = WebApplication.CreateBuilder(args);

// Add Application Insights telemetry
builder.Services.AddApplicationInsightsTelemetry();

// Add services to the container
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();

// In-memory storage for demo
var items = new List<Item>();

// GET all items with optional latency and error simulation
app.MapGet("/api/items", async (int? latency, bool? simulateError) =>
{
    // Simulate latency if specified
    if (latency.HasValue && latency.Value > 0)
    {
        await Task.Delay(latency.Value);
    }

    // Simulate error if specified
    if (simulateError == true)
    {
        return Results.Problem("Simulated server error", statusCode: 500);
    }

    return Results.Ok(items);
})
.WithName("GetItems")
.WithOpenApi();

// GET single item by id
app.MapGet("/api/items/{id:int}", (int id) =>
{
    var item = items.FirstOrDefault(i => i.Id == id);
    return item is not null ? Results.Ok(item) : Results.NotFound();
})
.WithName("GetItem")
.WithOpenApi();

// POST new item
app.MapPost("/api/items", (ItemRequest request) =>
{
    var item = new Item(items.Count + 1, request.Name, request.Description);
    items.Add(item);
    return Results.Created($"/api/items/{item.Id}", item);
})
.WithName("CreateItem")
.WithOpenApi();

app.Run();

record Item(int Id, string Name, string? Description);
record ItemRequest(string Name, string? Description);
