# User Management Service

## Overview

The User Management Service is a microservice in the clearSky SaaS project responsible for handling user registration, authentication, credential management, and user information retrieval. It provides secure login via JWT, manages student and instructor accounts, and publishes user-related events via RabbitMQ for synchronization with other services.

## Features

- Register new users with hashed passwords and role-based access
- Authenticate users and issue JWTs (JSON Web Tokens)
- Change user passwords securely with automatic event publishing
- Retrieve detailed user information by ID
- Logout endpoint for session confirmation
- Publish user creation and update events to RabbitMQ for system-wide sync

## API Endpoints

- `POST /users/register` : Registers a new user into the system. This action is restricted to institution admins, depending on user roles.
- `POST /users/login` : Authenticates a user using email and password, and returns a signed JWT token for authorized access to other services.
- `POST /users/logout` : Logs the user out by invalidating their session or token on the client side.
- `POST /users/change/password` : Allows an institution admin to update the password of a user.
- `GET /users/info/:id` : Retrieves profile information for a specific user.
- `GET /users/healthcheck` : Returns a simple response indicating whether the User Management Service is operational.

## Event Publishing

This service integrates with **RabbitMQ** to publish events whenever user data changes.

### Published Events

| Event Type       | Trigger                             | Description                              |
|------------------|-------------------------------------|------------------------------------------|
| `user_inserted`  | On successful registration          | Notifies consumers about a new user      |
| `user_updated`   | On password change                  | Notifies consumers to update user access |

### Queue Binding

- Publishes messages to a durable queue named `user.sync`
- Events are JSON-formatted and include all necessary user metadata

This event-driven integration ensures that other microservices can stay up-to-date with user account changes in a distributed system.

## Setup and Running

To set up and run the User Management Service, please refer to the general project README for Docker installation instructions.