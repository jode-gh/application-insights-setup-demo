variable "project_name" {
  description = "Project name used for resource naming"
  type        = string
  default     = "appinsights-demo"
}

variable "resource_group_name" {
  description = "Name of the Azure resource group"
  type        = string
  default     = "rg-appinsights-demo"
}

variable "location" {
  description = "Azure region for resources"
  type        = string
  default     = "germanywestcentral"
}

variable "subscription_id" {
  description = "Azure subscription ID"
  type        = string
}
