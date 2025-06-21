# Grades Statistics Service

## Overview

The Grades Statistics Service is a microservice in the clearSky SaaS project responsible for generating statistical summaries and distributions of student grades for finalized courses. It retrieves and prepares both total and per-question grade breakdowns. This service ensures that statistical data is only calculated after all grades for a given class and exam period are finalized. It also integrates with RabbitMQ to consume live grade updates.

## Features

- Generate histogram-like statistics of total grade distributions per class and exam period
- Generate per-question grade statistics across students
- Automatically fills in missing grade levels (0–10) for uniform output
- Validates that all grades are finalized before producing results
- Consumes real-time updates to grade data from RabbitMQ to stay synchronized

## API Endpoints

- `GET /statistics/statistics_info/:class_id/:exam_period` : Returns detailed statistical distributions of total and per-question grades for a finalized class and exam period.
- `GET /statistics/healthcheck` : Returns a simple response indicating whether the Grades Statistics Service is operational.

## Event Consumption

This service integrates with **RabbitMQ** to listen for real-time grade updates. It subscribes to the `grades_sync_exchange` fanout exchange and synchronizes the internal grade and question tables accordingly.

### Subscribed Events

- `grades_inserted` : Inserts a new grade entry and its associated questions into the database.   
- `grades_updated`  : Finalizes an existing grade and updates the associated question grades.     

### Queue Binding

- Anonymous, exclusive queue bound to `grades_sync_exchange` (fanout type)
- Automatically acknowledges messages after successful DB operations

This ensures that the statistics service always reflects the latest finalized data, allowing consistent analytics across the platform.

## Setup and Running

To set up and run the Grades Statistics Service, please refer to the general project README for Docker installation instructions. 