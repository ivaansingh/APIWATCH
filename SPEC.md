# APIWatch — Technical Specification

## 1. Project Overview

APIWatch is a full-stack API monitoring and performance analytics platform that automatically monitors API endpoints, measures response times, detects downtime and visualizes reliability metrics.

**Development timeline:** 5–7 days.

## 2. Technology Stack

- Frontend: React.js, Vite, CSS, Recharts
- Backend: Java 21, Spring Boot 3.x
- Database: PostgreSQL 17
- ORM: Spring Data JPA, Hibernate
- HTTP Client: Java HttpClient
- Scheduler: Spring Scheduler
- Build Tool: Maven
- API Testing: Postman
- Version Control: Git and GitHub
- IDE: VS Code and Antigravity

## 3. MVP Features

- Endpoint registration, modification and deletion.
- Configurable monitoring intervals.
- Enable and disable monitoring.
- Automated and manual health checks.
- HTTP status code and response time tracking.
- Historical monitoring results.
- Uptime and performance analytics.
- Automatic incident detection and recovery.
- Interactive monitoring dashboard.
- URL validation and SSRF protection.

## 4. System Architecture

Layered monolithic architecture:

React Frontend → REST Controllers → Service Layer → Repository Layer → PostgreSQL

The monitoring scheduler invokes the monitoring service, which communicates with external APIs and stores monitoring results.

## 5. Database Schema

### endpoints

| Column | Type |
|---|---|
| id | BIGINT, PK |
| name | VARCHAR(100) |
| url | VARCHAR(2048) |
| interval_seconds | INTEGER |
| enabled | BOOLEAN |
| created_at | TIMESTAMPTZ |
| next_check_at | TIMESTAMPTZ |

### monitoring_results

| Column | Type |
|---|---|
| id | BIGINT, PK |
| endpoint_id | BIGINT, FK |
| http_status_code | INTEGER, nullable |
| response_time_ms | BIGINT, nullable |
| health_status | VARCHAR(20) |
| checked_at | TIMESTAMPTZ |
| error_message | TEXT, nullable |

### incidents

| Column | Type |
|---|---|
| id | BIGINT, PK |
| endpoint_id | BIGINT, FK |
| started_at | TIMESTAMPTZ |
| recovered_at | TIMESTAMPTZ, nullable |
| duration_seconds | BIGINT, nullable |
| status | VARCHAR(20) |

### Database Constraints

- One endpoint can have multiple monitoring results and incidents.
- Only one open incident is permitted per endpoint.
- Index monitoring results by endpoint ID and check timestamp.
- Store timestamps in UTC.
- Endpoint deletion removes associated results and incidents.

## 6. Monitoring Rules

- HTTP method: GET.
- Supported intervals: 1, 5, 10, 15 and 30 minutes.
- Default interval: 5 minutes.
- Request timeout: 10 seconds.
- Scheduler frequency: 30 seconds.
- HTTP 2xx responses are successful.
- Other responses, timeouts and connection errors are failures.
- First failed check opens an incident.
- Next successful check resolves the incident.
- Prevent overlapping checks for the same endpoint.
- Disabled endpoints are excluded from scheduled monitoring.
- Initial endpoint health is UNKNOWN.

## 7. Analytics

- Uptime percentage = successful checks / total checks × 100.
- Average response time = total measured response time / measured check count.
- Downtime duration = recovery timestamp − incident start timestamp.
- Uptime represents check-based availability.
- Metrics without sufficient data display N/A.

## 8. Security Requirements

- Allow only HTTP and HTTPS URLs.
- Block loopback, private, link-local and other non-public network destinations.
- Validate resolved IPv4 and IPv6 addresses.
- Protect against DNS rebinding.
- Disable HTTP redirects.
- Enforce request timeouts and response size limits.
- Limit monitoring concurrency.
- Keep credentials outside source code.
- Restrict public access to endpoint management and manual checks before deployment.

## 9. Development Rules

- Complete one task at a time.
- Test each major component before proceeding.
- Identify root causes before modifying code.
- Avoid unnecessary dependencies and overengineering.
- Use VS Code for routine development.
- Use Antigravity for complex implementation and debugging.
- Commit verified changes using Git.
- Maintain project documentation continuously.

## 10. Out of Scope

- Microservices
- Kubernetes
- Distributed monitoring
- AI integrations
- Email alerts
- Downloadable reports
- Full user account management

Optional features may be considered after MVP completion.

## 11. Definition of Done

- Functional endpoint management.
- Automated and manual monitoring.
- Accurate performance analytics.
- Working incident management.
- Integrated React dashboard.
- Verified security controls.
- Documented REST APIs.
- Functional and integration tests.
- GitHub repository.
- Deployment where feasible.
- Complete project documentation.