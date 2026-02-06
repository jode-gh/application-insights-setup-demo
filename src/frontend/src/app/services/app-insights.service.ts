import { Injectable } from '@angular/core';
import { ApplicationInsights } from '@microsoft/applicationinsights-web';
import { environment } from '../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AppInsightsService {
    private appInsights: ApplicationInsights;

    constructor() {
        this.appInsights = new ApplicationInsights({
            config: {
                connectionString: environment.appInsightsConnectionString,
                enableAutoRouteTracking: true, // Track route changes automatically
                enableCorsCorrelation: true,   // Enable correlation with backend
                enableRequestHeaderTracking: true,
                enableResponseHeaderTracking: true
            }
        });

        if (environment.appInsightsConnectionString) {
            this.appInsights.loadAppInsights();
        }
    }

    // Track custom events
    trackEvent(name: string, properties?: { [key: string]: string }) {
        this.appInsights.trackEvent({ name }, properties);
    }

    // Track page views
    trackPageView(name?: string, uri?: string) {
        this.appInsights.trackPageView({ name, uri });
    }

    // Track exceptions
    trackException(exception: Error, properties?: { [key: string]: string }) {
        this.appInsights.trackException({ exception }, properties);
    }

    // Track custom metrics
    trackMetric(name: string, average: number, properties?: { [key: string]: string }) {
        this.appInsights.trackMetric({ name, average }, properties);
    }

    // Track traces/logs
    trackTrace(message: string, properties?: { [key: string]: string }) {
        this.appInsights.trackTrace({ message }, properties);
    }

    // Set authenticated user context
    setAuthenticatedUserContext(userId: string) {
        this.appInsights.setAuthenticatedUserContext(userId);
    }

    // Clear authenticated user context
    clearAuthenticatedUserContext() {
        this.appInsights.clearAuthenticatedUserContext();
    }
}
