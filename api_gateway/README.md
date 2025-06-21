# API Gateway

## Overview

The API Gateway is the central entry point for all client requests in the clearSky SaaS project. It acts as a unified interface, forwarding requests to the appropriate backend microservices, aggregating data when needed, and managing security headers and authentication tokens. The gateway enables clean separation of concerns, simplifies client logic, and enforces consistent communication with all internal services.

## Features

- Routes requests to the backend microservices 
- Combines data from multiple services (e.g., student and grade information)
- Adds standardized headers for internal communication
- Handles authentication token forwarding (`x-observatory-auth`)
- Performs health checks for underlying services
- Supports multipart requests (e.g., Excel uploads)
- Ensures secure and efficient service orchestration

## Connected Services

The API Gateway interfaces with the following internal services:

| Service                        | Description                                              | Internal URL                                     |
|-------------------------------|----------------------------------------------------------|--------------------------------------------------|
| User Management Service        | Handles login, registration, password changes, etc.     | `http://user-management-service:4001`           |
| Institution Management Service| Registers and lists academic institutions                | `http://institution-management-service:4002`     |
| Grades Overview Service        | Provides access to student grades and class info         | `http://grades-overview-service:4003`            |
| Grades Processing Service      | Validates and uploads Excel grade data                   | `http://grades-processing-service:4004`          |
| Grades Review Service          | Manages review requests and instructor replies           | `http://grades-review-service:4005`              |
| Grades Statistics Service      | Returns analytical summaries of grade distributions      | `http://grades-statistics-service:4006`          |

## Header Handling

All outgoing requests from the API Gateway include:
- `X-Trusted-Origin: api-gateway`
- `x-observatory-auth`: Propagated from client request headers

These headers ensure that backend services can trust the source and verify authorization.

## Setup and Running

To set up and run the API Gateway, please refer to the general project README for Docker installation instructions.