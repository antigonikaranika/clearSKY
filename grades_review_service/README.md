# Grades Review Service

## Overview

The Grades Review Service is a microservice in the clearSky SaaS project responsible for handling student review requests and instructor replies related to finalized grades. It provides endpoints for submitting and retrieving reviews, managing instructor responses, and checking review statuses. The service ensures transparent communication between students and instructors in a post-grading phase.

## Features

- Submit a new review request for a specific grade
- Respond to submitted reviews as an instructor
- Retrieve replies to student-submitted reviews
- Check whether a review exists for specific grades
- Fetch all pending (unanswered) reviews for instructors

## API Endpoints

- `POST /review/new` : Allows a student to submit a new review request for a specific grade, including their reasoning or feedback.
- `POST /review/reply` : Enables the instructor to respond to a submitted review request.
- `GET /review/:instructor_id` : Retrieves all review requests addressed to a specific instructor, enabling them to view and manage the submitted reviews.
- `POST /review/check` : Checks if there is an active review for each grade in a provided list of grade IDs. Useful for determining which grades already have pending or completed review submissions.
- `GET /review/reply/:grade_id` : Fetches the instructor’s reply to a review for a specific grade, if available.
- `GET /review/healthcheck` : Returns a simple status message to confirm that the Grades Review Service is running and accessible.

## Setup and Running

To set up and run the Grades Review Service, please refer to the general project README for Docker installation instructions. 