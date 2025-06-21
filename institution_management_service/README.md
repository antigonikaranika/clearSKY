# Institution Management Service

## Overview

The Institution Management Service is a microservice in the clearSky SaaS project that handles the creation, listing, and retrieval of academic institutions. It provides foundational support to all other services that depend on institution-level context, such as class creation, user registration, and grade management.

## Features

- Register a new academic institution with address and location details
- Retrieve the name of an institution by its ID
- List all registered institutions in the system

## API Endpoints

- `POST /institutions/register` : Registers a new academic institution with name, street address, city, and ZIP code.
- `GET /institutions/inst_name/:id` : Retrieves the name of a specific institution based on its unique ID.
- `GET /institutions/list` : Returns a list of all registered institutions.
- `GET /institutions/healthcheck` : Returns a simple response indicating whether the Institution Management Service is operational.

## Setup and Running

To set up and run the Institution Management Service, please refer to the general project README for Docker installation instructions. 