output "instrumentation_key" {
  description = "Application Insights Instrumentation Key (for legacy SDK)"
  value       = azurerm_application_insights.main.instrumentation_key
  sensitive   = true
}

output "connection_string" {
  description = "Application Insights Connection String (recommended)"
  value       = azurerm_application_insights.main.connection_string
  sensitive   = true
}

output "app_insights_name" {
  description = "Application Insights resource name"
  value       = azurerm_application_insights.main.name
}

output "resource_group_name" {
  description = "Resource group name"
  value       = azurerm_resource_group.main.name
}
