# Grades Processing Service

## Overview

The Grades Processing Service is a microservice in the clearSky SaaS project responsible for validating, uploading, and finalizing student grade submissions from academic institutions. It processes Excel files containing student grades, performs strict validation on their format and content, stores grade data in the system, and synchronizes updates via RabbitMQ. It also consumes user account events (such as password changes or new registrations) to maintain consistency with the User Management Service. This service ensures both temporary and final grades are handled accordingly, preventing duplication and enforcing submission sequences.

## Features

- Validate Excel files for structure, content, and consistency
- Ensure correct weight distribution and data integrity in uploaded grades
- Insert temporary grade records into the system
- Finalize existing grades and mark them as complete
- Publish grade events to a message queue (RabbitMQ) for synchronization
- Consume user account events to stay in sync with the User Service
- Enforce constraints such as uniqueness and proper submission order

## API Endpoints

- `POST /processing/upload` : Allows instructors to upload an Excel file containing the initial or final grades for a course. The file is parsed and the grades are stored for further processing and review.
- `POST /processing/check` : Validates the structure and logical consistency of an uploaded grades Excel file before processing.

This endpoint performs the following:

  - **Structural Checks**:  
    Ensures the file contains all required columns (e.g., registration number, student name, grades, question fields) in the correct format.

  - **Logical Checks**:
    - If uploading **temporary grades**:
      - Rejects the upload if temporary grades have already been submitted.
      - Rejects the upload if final grades have already been submitted.
    - If uploading **final grades**:
      - Rejects the upload if final grades have already been submitted.
      - Rejects the upload if temporary grades have not been submitted yet.

  Returns informative error messages to guide instructors in correcting submission issues.

- `GET /processing/healthcheck`: Returns a simple response indicating whether the Grades Processing Service is operational.

## Event Messaging

This service integrates with **RabbitMQ** to:
- **Publish** events related to grade insertions and updates (`grades_inserted`, `grades_updated`)
- **Consume** events related to user account changes:

### Published Events

- `grades_inserted` : Broadcast after inserting temporary grades and associated questions     
- `grades_updated`  : Broadcast after finalizing grades and updating associated questions     

These events are published to a `fanout` exchange named `grades_sync_exchange`. Other services bind anonymous queues to receive the updates.

### Subscribed Events

- `user_inserted` : Adds a new user account to the local database                     
- `user_updated`  : Updates the password of an existing user                          

### Queue Binding

- Listens to a durable queue named `user.sync`
- Automatically acknowledges messages after applying the DB update

This integration ensures that the Grades Processing Service remains synchronized with the User Management Service in a distributed system environment.

## Setup and Running
To set up and run the Grades Processing Service, please refer to the general project README for Docker installation instructions.