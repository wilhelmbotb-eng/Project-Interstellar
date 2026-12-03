# INTERSTELLAR Backend

The first backend milestone provides:

- ASP.NET Core 8 API
- SQLite development database
- Account registration and login through ASP.NET Core Identity
- Authenticated player profile endpoint
- Chapter One season catalogue
- Health endpoint

## Requirements

- .NET 8 SDK

## Run locally

From this directory:

```bash
dotnet restore Interstellar.Api/Interstellar.Api.csproj
dotnet run --project Interstellar.Api/Interstellar.Api.csproj
```

The API runs at http://localhost:5180.

## Routes

| Method | Route | Purpose |
|---|---|---|
| GET | /health | API health |
| POST | /auth/register | Create account |
| POST | /auth/login | Sign in and receive bearer token |
| POST | /auth/refresh | Refresh token |
| GET | /api/profile | Current authenticated profile |
| GET | /api/seasons | Chapter One season catalogue |

Identity registration accepts the standard Identity API JSON fields, including email and password. The current profile display name defaults to empty; a dedicated profile-update route is a follow-up task.

## Important

SQLite is for local development. Before a public release, move to a managed database such as PostgreSQL, configure HTTPS, restrict CORS to the real launcher origins, add rate limiting and email verification, and review account security.

This API does not download, launch, authenticate, or connect to Fortnite. Original Fortnite integration remains dependent on explicit authorisation and supported access from the rights holder.
