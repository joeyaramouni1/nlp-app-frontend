# SummarQ Frontend

[![Node.js CI](https://github.com/joeyaramouni1/nlp-app-frontend/actions/workflows/node.js.yml/badge.svg)](https://github.com/joeyaramouni1/nlp-app-frontend/actions/workflows/node.js.yml)
[![Deploy to Amazon ECS](https://github.com/joeyaramouni1/nlp-app-frontend/actions/workflows/aws.yml/badge.svg)](https://github.com/joeyaramouni1/nlp-app-frontend/actions/workflows/aws.yml)

SummarQ is a React web application for turning content into concise summaries and answering questions from source text.

Users can summarize pasted text or website links, extract text from uploaded or YouTube videos, ask questions against the generated text, save results, and manage their saved documents.

## Features

- **Text summarization** - send text or a website link to the backend and choose a summary length from 1 to 20 sentences
- **Context-aware Q&A** - ask a natural-language question about text or converted video content
- **Video transcription** - upload a video file or provide a YouTube URL for text conversion
- **Saved documents** - save results, browse them, open their details, and delete them
- **Authentication** - sign up, log in, log out, and protect saved-document routes
- **Feedback** - submit feedback to the backend
- **Analytics** - optional Google Analytics 4 event tracking
- **Responsive interface** - React, Bootstrap, and Reactstrap-based UI

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | React 18 |
| Routing | React Router 6 |
| HTTP | Fetch API and Axios |
| Forms and validation | Formik and Yup |
| UI | Bootstrap 5, React Bootstrap, Reactstrap |
| Authentication state | HTTP cookies and `localStorage` |
| Notifications | React Toastify and SweetAlert2 |
| Analytics | Google Analytics 4 |
| Testing | Jest and React Testing Library |
| Production server | Express |
| Containers | Docker and Docker Compose |
| Infrastructure | Terraform for AWS ECS, ALB, networking, ECR, and supporting resources |
| Deployment | GitHub Actions to Amazon ECS |

## Application Routes

| Route | Description | Access |
| --- | --- | --- |
| `/` | Video upload, YouTube conversion, summarization, and Q&A | Public |
| `/summarize` | Text or website summary and Q&A | Public |
| `/login` | User login | Public |
| `/users` | Account registration | Public |
| `/saved-documents` | Saved document list | Authenticated |
| `/users/items/:itemId` | Saved document details | Authenticated |
| `/feedback` | Feedback form | Public |

## Prerequisites

- Node.js 18 or newer
- npm
- A running SummarQ backend API
- Docker and Docker Compose for container-based development (optional)
- AWS and Terraform credentials for infrastructure changes (optional)

## Configuration

The frontend reads configuration from Create React App environment variables.

Create a `.env` file in the repository root:

```dotenv
REACT_APP_API_URL=http://localhost:8000
REACT_APP_GA_TRACKING_CODE=G-XXXXXXXXXX
```

| Variable | Required | Description |
| --- | --- | --- |
| `REACT_APP_API_URL` | Yes | Base URL of the backend API. It is used for authentication, summaries, Q&A, video conversion, saved documents, and feedback. |
| `REACT_APP_GA_TRACKING_CODE` | No | Google Analytics 4 measurement ID. |

Environment variables must be present before the React development server or production build starts.

The frontend sends credential-bearing requests with `credentials: "include"`. The backend therefore needs to allow the frontend origin and accept cross-origin cookies.

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm start
```

Open <http://localhost:3000>.

The app reloads automatically when source files change.

## Docker Development

Build and start the frontend with Docker Compose:

```bash
docker compose up --build frontend
```

The development app is available at <http://localhost:3000>.

Run the test container:

```bash
docker compose up --build frontend-tests
```

To stop and remove the containers:

```bash
docker compose down
```

## Testing

Run tests in watch mode:

```bash
npm test
```

Run the complete test suite once:

```bash
npm test -- --watchAll=false
```

Run the tests through Docker:

```bash
make test
```

The test suite covers authentication flows, text and video analysis, saved documents, API request helpers, shared components, navigation, signup, login, and feedback.

## Production Build

Create an optimized production bundle:

```bash
npm run build
```

The generated files are written to `build/`.

The repository includes an Express server that serves the production bundle and a health endpoint:

```bash
npm run start:prod
```

- `/health` returns `200 OK`
- Other routes fall back to `build/index.html` for React Router
- The server listens on port `80`

### Production Docker Image

Build and run the production image:

```bash
docker build --target prod -t summarq-frontend .
docker run --rm -p 3000:80 summarq-frontend
```

Open <http://localhost:3000>.

> **Container configuration:** the React app reads `REACT_APP_*` values at build time, not at Express runtime. In normal Docker builds, pass the values as build arguments or ensure they are present in the build environment when `npm run build` executes.

## Backend API

The frontend is designed to work with a separate HTTP backend at `REACT_APP_API_URL`. It expects endpoints including:

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/summarize` | `POST` | Summarize text |
| `/answer` | `POST` | Answer a question from supplied context |
| `/upload` | `POST` | Upload and convert video content |
| `/upload_youtube` | `POST` | Convert a YouTube video |
| `/users/signup/` | `POST` | Create an account |
| `/users/login/` | `POST` | Authenticate a user |
| `/users/logout` | `POST` | End the user session |
| `/is_authenticated` | `GET` | Check the current session |
| `/users/items/` | `GET`, `POST` | List or create saved documents |
| `/users/items/:itemId` | `GET`, `DELETE` | Retrieve or delete a saved document |
| `/feedback` | `POST` | Submit feedback |

The exact request and response contracts are implemented in `src/components/api/` and the authentication components.

## Deployment

The repository deploys through GitHub Actions:

- [.github/workflows/node.js.yml](.github/workflows/node.js.yml) builds the development Docker target and runs tests for pushes and pull requests to `master`.
- [.github/workflows/aws.yml](.github/workflows/aws.yml) builds the production image, pushes it to Amazon ECR, renders the ECS task definition, and deploys to ECS on pushes to `master`.

The AWS deployment is configured for `us-east-1` and is provisioned with Terraform in [`terraform/`](terraform/). The production ECS task definition uses port `80`, the API URL `https://api.summarq.com`, and a GA tracking variable.

Typical AWS setup variables include the AWS access and secret keys plus `REACT_APP_GA_TRACKING_CODE`. Keep credentials in CI secrets or an environment-specific secrets workflow rather than committing them.

## Project Structure

```text
.
├── public/                  # HTML template and static public assets
├── src/
│   ├── components/
│   │   ├── api/             # Backend request components
│   │   ├── shared/          # Reusable inputs, outputs, buttons, and loading UI
│   │   ├── text/            # Text summarization and Q&A
│   │   └── video/           # Video and YouTube conversion
│   ├── components-test/     # Jest and React Testing Library suites
│   ├── images/              # UI assets
│   ├── styles/              # Component and shared CSS
│   ├── App.js               # Route and analytics configuration
│   └── withAuth.js          # Protected-route authentication helper
├── terraform/               # AWS infrastructure definitions
├── .github/workflows/       # CI and ECS deployment workflows
├── Dockerfile               # Development and production container targets
├── docker-compose.yaml      # Local app and test services
├── server.js                # Express production static server
└── package.json             # Scripts and dependencies
```

## Contributing

1. Create a branch from `master`.
2. Make focused changes and add or update relevant tests.
3. Run `npm test -- --watchAll=false`.
4. Run `npm run build` to verify the production bundle.
5. Open a pull request against `master`.

For infrastructure changes, review the Terraform plan before applying resources:

```bash
cd terraform
terraform init
terraform plan
```
