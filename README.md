# Stripe Payment Integration

This repository contains a sample Stripe payment integration with a React frontend and a Spring Boot backend API.

Overview
- Frontend: `catalogue-payment` — React app using Stripe Elements
- Backend: `payment-api` — Spring Boot application exposing a payment endpoint

This README explains how to set up, run, test, and troubleshoot the project locally.

Contents
- `catalogue-payment/` — React frontend (create-react-app)
- `payment-api/` — Spring Boot backend (Maven)

Prerequisites
- Node.js (16+ recommended) and npm or yarn
- Java 17+ and Maven 3.6+
- A Stripe account and API keys (publishable & secret)

Environment variables

Frontend (React)
- CATALOGUE_PAYMENT_STRIPE_PUBLISHABLE_KEY — your Stripe publishable key (starts with `pk_`)
- REACT_APP_API_BASE_URL — URL of the backend API (defaults to `http://localhost:8080`)

Backend (Spring Boot)
- STRIPE_SECRET_KEY — your Stripe secret key (starts with `sk_`)
- server.port — can be set in `application.properties` or with `-Dserver.port=...`

Quick start — run locally

1) Start the backend API

```bash
cd payment-api
# build
mvn -DskipTests package
# run (default port 8080)
mvn spring-boot:run
```

2) Start the frontend

```bash
cd catalogue-payment
# install deps
npm install
# set env (macOS / zsh example)
export REACT_APP_API_BASE_URL=http://localhost:8080
export CATALOGUE_PAYMENT_STRIPE_PUBLISHABLE_KEY=pk_test_...
# start dev server
npm start
```

Open `http://localhost:3000` in your browser. The frontend calls the backend API to create payment intents and uses Stripe Elements to collect card details.

Running tests

Frontend

```bash
cd catalogue-payment
npm test
```

Backend

```bash
cd payment-api
mvn test
```

Building production artifacts

Frontend

```bash
cd catalogue-payment
npm run build
# serves static files to be deployed to a static host or served by backend
```

Backend

```bash
cd payment-api
mvn -DskipTests package
# resulting JAR in target/
```

Environment and security notes
- Never commit your Stripe secret key to source control.
- Use a .env file or your platform's secret manager for production.

Troubleshooting
- CORS errors: Ensure the backend allows requests from `http://localhost:3000` or the frontend origin. Check `PaymentConfig.java` in `payment-api`.
- Stripe authentication errors: Verify you set the correct `STRIPE_SECRET_KEY` on the backend and `REACT_APP_STRIPE_*` publishable key on the frontend.
- Build or test failures: Run `npm install` in `catalogue-payment` and `mvn -U test` in `payment-api` to refresh dependencies.

Project structure

catalogue-payment/
- React source in `src/` (components, api/payment-api.js)
- `package.json` contains start/build/test scripts

payment-api/
- Standard Spring Boot layout under `src/main/java`
- `HELP.md` included with references

Contributing
- Fork the repo, create a feature branch, and open a pull request.
- Run frontend and backend tests before submitting.

License
- This project is provided as-is. Add a LICENSE file if you plan to publish.

Contact
- For questions about this repository, open an issue or contact the maintainer.
