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

## Project Live URL
- Frontend: https://customer-relationship-mgmt.netlify.app/
- Backend API: https://crm-backend-hdiu.onrender.com/api

## Deployment

This project is deployed across three platforms:

### Frontend — Netlify
- The Angular frontend is built using `npm run build`, which outputs to `dist/frontend`.
- `frontend/netlify.toml` configures the build command, publish directory, and SPA redirect rules.
- Netlify hosts the static Angular build.
- Live URL: https://customer-relationship-mgmt.netlify.app/

### Backend — Render
- The Spring Boot backend is deployed on Render as a web service.
- `backend/Dockerfile` builds the application using Maven and runs it with a lightweight JRE.
- Production environment variables are injected at runtime:
  - `MYSQL_URL` — database JDBC URL
  - `MYSQL_USER` — database username
  - `MYSQL_PASSWORD` — database password
  - `CORS_ALLOWED_ORIGINS` — comma-separated list of allowed frontend origins
  - `PORT` — assigned by Render (defaults to `8080` if unset)
- The backend listens on the `PORT` environment variable via `server.port=${PORT:8080}`.
- Live URL: https://crm-backend-hdiu.onrender.com/api

### Database — Railway
- The MySQL database is provisioned on Railway.
- Render injects the Railway database connection string as `MYSQL_URL`, along with credentials.
- Spring Boot reads these values from environment variables in `application.properties`.

### CORS Configuration
- CORS is handled by `CorsConfig.java`, which reads allowed origins from the `CORS_ALLOWED_ORIGINS` environment variable.
- This allows the Netlify frontend to communicate with the Render backend without CORS errors.

### Deployment Notes
- Externalize production database credentials.
- Add a Spring production profile and `application-prod.properties`.
- Update CORS origins for final production hosting.

## Future Improvements
- Add CI/CD pipelines for automated build and deploy
- Add production profile and externalized environment variables
- Replace `spring.jpa.hibernate.ddl-auto=update` with a migration tool such as Flyway or Liquibase
- Harden secrets with environment-based config

## License
MIT License

## Author
Prepared for GitHub portfolio readiness.
