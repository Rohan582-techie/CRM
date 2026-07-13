# Customer Lead CRM System

## Project Overview
Customer Lead CRM is a full-stack monorepo containing a Spring Boot backend and an Angular frontend for managing customer leads, follow-ups, notes, and dashboards.

## Tech Stack
- Java 17
- Spring Boot 3.x
- Maven
- MySQL
- Angular 15
- Angular Material
- Chart.js
- ngx-toastr

## Architecture
- `backend/` — Spring Boot REST API with JPA persistence
- `frontend/` — Angular SPA consuming backend APIs
- `postman/` — Postman collection for API testing

## Features
- Lead and customer management
- Follow-up scheduling and reminders
- Dashboard KPIs and charts
- Login and authentication flows
- Excel export for lead data
- Responsive Angular UI with Material design

## Folder Structure
- `backend/`
  - `src/main/java` — backend application source code
  - `src/main/resources` — Spring Boot configuration
  - `pom.xml` — Maven project definition
- `frontend/`
  - `src/` — Angular application source code
  - `src/environments` — environment-specific settings
  - `angular.json` — Angular CLI configuration
  - `package.json` — frontend dependencies and scripts
- `postman/` — API testing collection
- `.gitignore` — repository ignore rules

## Installation
### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- npm 9 or higher
- MySQL 8 or higher
- Git

## Backend Setup
1. Configure database credentials in `backend/src/main/resources/application.properties`.
2. Create the MySQL database `customer_lead_crm`.
3. Build the backend:
```bash
cd backend
mvn clean package
```
4. Run the backend:
```bash
java -jar target/lead-crm-1.0.0.jar
```

## Frontend Setup
1. Install dependencies:
```bash
cd frontend
npm install
```
2. Start the frontend:
```bash
npm start
```
3. Open the app at `http://localhost:4200/`

## Database Setup
- Ensure the database exists before starting the backend.
- Update `spring.datasource.username` and `spring.datasource.password` in `backend/src/main/resources/application.properties`.

## Running Locally
- Backend API: `http://localhost:8080/api`
- Frontend: `http://localhost:4200/`

## API URL
- Development backend API: `http://localhost:8080/api`
- Production frontend API base: `'/api'`

## Deployment Notes
- Externalize production database credentials.
- Add a Spring production profile and `application-prod.properties`.
- Update CORS origins for final production hosting.

## Screenshots
Add UI screenshots in `docs/screenshots/` once available.

## Future Improvements
- Add CI/CD pipelines for automated build and deploy
- Add production profile and externalized environment variables
- Replace `spring.jpa.hibernate.ddl-auto=update` with a migration tool such as Flyway or Liquibase
- Harden secrets with environment-based config

## License
MIT License

## Author
Prepared for GitHub portfolio readiness.
