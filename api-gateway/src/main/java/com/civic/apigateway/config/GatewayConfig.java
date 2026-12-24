package com.civic.apigateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {

        return builder.routes()

                // Auth Service
                .route("auth-service", r -> r
                        .path("/api/auth/**")
                        .uri("http://localhost:8081"))

                // User Service
                .route("user-service", r -> r
                        .path("/api/users/**")
                        .uri("http://localhost:8082"))

                // Complaint Service
                .route("complaint-service", r -> r
                        .path("/api/complaints/**")
                        .uri("http://localhost:8083"))

                // Department Service
                .route("department-service", r -> r
                        .path("/api/departments/**")
                        .uri("http://localhost:8084"))

                // Notification Service
                .route("notification-service", r -> r
                        .path("/api/notifications/**")
                        .uri("http://localhost:8085"))

                .build();
    }
}