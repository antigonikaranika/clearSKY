# clearSKY

## Description

**clearSKY** is a web-based SaaS (Software as a Service) platform designed to streamline the grade review process in educational institutions. Aimed at instructors and students, clearSKY simplifies the cycle of publishing, reviewing, and finalizing course grades while minimizing manual workload and administrative friction.

## Key Features

- **User Management** – Support for both instructors and students.
- **Institution Registration** – Institutions can register to use the service.
- **Initial Grade Upload** – Instructors upload provisional grades (Excel format).
- **Grade Viewing** – Students can access their grades and class statistics.
- **Grade Review Requests** – Students may submit grade revision requests.
- **Instructor Responses** – Instructors can respond directly to each request.
- **Final Grade Submission** – Instructors finalize grades after review.
- **Grade Statistics** – Students can view anonymized statistics across all courses.

## Contributors

- [**Antigoni Karanika**](https://github.com/antigonikaranika)  
  Developed the backend services for:

  - Grades Overview
  - Grades Statistics
  - Institution Management

  Also implemented the corresponding API Gateway for these services and set up the RabbitMQ queue for synchronizing user data between microservices.

- [**Enrica-Iliana Maggiori**](https://github.com/ilianamaggiori)  
  Developed the front-end application, designing the user interface and integrating it with backend services through the API Gateway.

- [**Manolis Pantelakis**](https://github.com/mpantelakis)  
  Developed the backend services for:

  - Grades Processing
  - User Management
  - Grades Review

  Also implemented the corresponding API Gateway for these services, configured the Docker-based deployment environment, implemented the RabbitMQ fanout exchange for syncing grades data, and oversaw system integration and project structure.

The development of the UML diagrams (Component, Deployment, Sequence, and API Class) was a collaborative team effort.

## Microservices Architecture

The clearSKY platform is composed of independent microservices, each responsible for a distinct aspect of the system. These services communicate primarily via HTTP and RabbitMQ events, ensuring modularity, scalability, and maintainability.

### Core Services

- [User Management Service](user_management_service)  
  Manages user registration, authentication (JWT-based), credentials, and roles for students and instructors. Publishes user-related events to synchronize with other services.

- [Grades Overview Service](grades_overview_service)  
  Provides read-only access to structured grade information, including summaries and detailed breakdowns. Synchronizes data by consuming grade update events via RabbitMQ.

- [Grades Processing Service](grades_processing_service)  
  Handles uploading, validating, and finalizing grades from Excel files. Processes both temporary and final grades, ensuring submission integrity and consistency with user events.

- [Grades Review Service](grades_review_service)  
  Manages student requests for grade reviews and instructor responses. Tracks review statuses to support transparent communication during the post-grading phase.

- [Grades Statistics Service](grades_statistics_service)  
  Generates statistical summaries and distributions for finalized grades. Calculates data only after grades are finalized and consumes live grade updates via RabbitMQ.

- [Front-end Service](front-end)  
  Provides the main user interface for students, instructors, and administrators. Communicates with backend microservices through the API Gateway.

- [API Gateway](./api_gateway)  
  Serves as a single entry point to all backend services. Routes requests securely, manages authentication, and enforces rate limiting.

## Containerization

- Each microservice is packaged and deployed as an independent Docker container.
- RabbitMQ runs as a dedicated Docker container, serving as the message broker for asynchronous inter-service communication.
- Each microservice has its own dedicated MySQL database, also running in separate Docker containers, ensuring data isolation and service independence.
- The entire system can be orchestrated using Docker Compose or Kubernetes for simplified deployment and scaling.

## Deployment

To deploy clearSKY locally or on a server using Docker Compose, follow these steps:

1. **Create a `.env` file** in the root project folder with the following environment variables:

   ```env
   HOST=your_server_ip_or_localhost
   JWT_SECRET=your_jwt_secret_key
   ```

2. **Build and start the containers** using Docker Compose:

   Run the following command in the root project directory to build all Docker images and start the containers:

   ```bash
   docker compose up --build
   ```

3. Once the containers are running, you can access the application at `http://<HOST>:3000`. Replace `<HOST>` with the value you set in your `.env` file (e.g., localhost or your server's IP).

## Diagrams

The following UML and system architecture diagrams were collaboratively designed to illustrate the structure and behavior of the clearSKY system:

- **Component Diagram**  
  Depicts the high-level architecture and how microservices interact through well-defined interfaces.

- **Deployment Diagram**  
  Shows how the application is deployed across containers using Docker, including services, databases, and infrastructure components like RabbitMQ.

- **Sequence Diagram**  
  Describes the flow of interactions between users (student/instructor/admin) and the system during key use cases, such as grade submission and review.

- **API Class Diagram**  
  Represents the internal structure of the API layer. For each microservice, it shows the API endpoints provided, including details such as request and response bodies, headers, and parameters.

All diagrams are available in the `architecture/` folder of the repository.

## AI Assistance Logs

### Overview:

Throughout our development process, we have integrated AI tools to support various project phases. The AI_logs folder in our repository serves as a dedicated space for recording these interactions. Each AI-generated response, along with the corresponding prompt, is systematically stored for future reference and analysis.

### Contents of the AI Logs:

The AI_logs folder contains multiple ZIP files, each corresponding to an AI interaction related to a specific aspect of the project. The naming convention for these files is:

`[phase]-[id].zip`

Where:

- [phase] → Indicates the project phase (design, architecture, testing, or requirements)
- [id] → A numerical identifier

#### Inside Each ZIP File we find:

- **A Text File (.txt) - User Prompt** → This file contains the exact query or request submitted to the AI tool. It provides context for the AI's response.
- **JSON File (.json)** → This file provides a structured summary of the interaction, detailing the context, tools used, time invested, and the perceived quality and impact of the AI's assistance.

### Example JSON Record:

Each AI interaction is documented in a structured JSON format like the following:

```json
{
  "answers": {
    "phase": "architecture",
    "action": "architectural decision",
    "scope": "frontend",
    "action experience": 2,
    "language": "n/a",
    "other language": "<fill in>",
    "aimodel": "chatgpt",
    "aimodel version": "GPT-4o",
    "open source aimodel": "<fill in>",
    "tool option": "online free",
    "experience with tool": 4,
    "time allocated (h)": "1",
    "time saved estimate (h)": "2",
    "quality of ai help": 4,
    "knowledge acquired": 4,
    "generic feeling - now": 4,
    "generic feeling - future": 4,
    "threat level": 4,
    "notes": "<fill in>"
  }
}
```

This structured format ensures consistency in documenting AI interactions and helps in assessing the impact of AI tools on our development process.

### Purpose and Use

The AI log serves as a structured record of our interactions with AI tools throughout the development process. Its key objectives include:

- **Documenting AI Interactions:** This log provides a transparent and organized account of how AI tools contributed to different phases of the project, ensuring traceability and accountability.
- **Assessing AI's Effectiveness:** By analyzing these records, we can evaluate the impact of AI assistance, measuring efficiency gains, knowledge acquisition, and overall usefulness in software development.
- **Guiding Future Projects:** These logs serve as a valuable resource for future teams, offering insights into best practices, potential challenges, and the evolving role of AI in engineering workflows.

By systematically capturing these interactions, we aim to refine our understanding of AI’s capabilities, identify areas for improvement, and explore its long-term potential in software development.
