# APIWatch — REST API Documentation

## Local Base URL (Planned)
http://localhost:8080/api

## Planned API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /endpoints | Register endpoint |
| GET | /endpoints | List endpoints |
| GET | /endpoints/{id} | Get endpoint details |
| PUT | /endpoints/{id} | Update endpoint |
| DELETE | /endpoints/{id} | Delete endpoint |
| PATCH | /endpoints/{id}/status | Enable or disable monitoring |
| POST | /endpoints/{id}/check | Trigger manual check |
| GET | /endpoints/{id}/results | Get monitoring history |
| GET | /endpoints/{id}/analytics | Get endpoint analytics |
| GET | /endpoints/{id}/incidents | Get endpoint incidents |
| GET | /dashboard/summary | Get dashboard metrics |
| GET | /incidents | Get all incidents |

## Implementation Status
All endpoints are currently planned.
Request and response schemas will be documented
during backend development.