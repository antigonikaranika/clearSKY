# Grades Overview Service

## Overview

The Grades Overview Service is a microservice in the clearSky SaaS project responsible for providing structured and accessible grade information across institutions, classes, students, and instructors. It serves as a read-only data access layer, fetching academic records, summarizing student performance, and offering detailed grade breakdowns. It also consumes grade-related events (insertions and updates) via RabbitMQ, keeping its data layer in sync with other services.

## Features

- Retrieve all classes with associated grade periods for a specific institution
- Fetch all grade summaries for a specific student
- Provide a breakdown of individual grades with per-question detail
- Identify pending (unfinalized) grades for instructor review
- Get contextual metadata for a specific grade (class name, exam period, student ID)
- Automatically sync grade data in real time via RabbitMQ consumer (insertions & updates)

## API Endpoints

- `GET /overview/all_classes/:institution_id` : Retrieves all classes with grade info for an institution.
- `GET /overview/grades/:student_id` : Returns the grades per class for a student.
- `GET /overview/grades_details/:id` : Provides detailed breakdown of a grade.
- `GET /overview/review_info/:grade_id` : Retrieves metadata for a specific grade review.
- `GET /overview/instructor/grades/:instructor_id` : Retrieves unfinalized grades for an instructor.
- `GET /overview/healthcheck`: Returns a simple response indicating whether the Grades Overview Service is operational.

## Event Consumption

This service integrates with **RabbitMQ** to listen for real-time grade updates. It subscribes to the `grades_sync_exchange` fanout exchange and performs database operations based on incoming events.

### Subscribed Events

- `grades_inserted` : Inserts a new grade entry and its associated questions into the database.   
- `grades_updated`  : Finalizes an existing grade and updates the associated question grades.     

### Queue Binding

- Anonymous, exclusive queue bound to `grades_sync_exchange` (fanout type)
- Automatically acknowledges messages after successful DB operations

This mechanism ensures that the **Grades Overview Service** maintains an up-to-date, queryable state based on grade insertions or finalizations performed by other services.

## Setup and Running
To set up and run the Grades Overview Service, please refer to the general project README for Docker installation instructions.