# 🏨 SmartStay — Luxury Scroll-Based Hotel Booking Platform

A full-stack luxury hotel room booking platform with an **AI-powered concierge chatbot**, built with **Spring Boot 3.4**, **Spring Security 6 (JWT)**, **React 18**, **Framer Motion**, and **Google Gemini AI**.

![Java 21](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.3-green)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-blue)
![Framer Motion](https://img.shields.io/badge/Framer--Motion-11.3-purple)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ Features

- **📜 Scroll-Driven UI**: Top luxury scroll progress indicator, parallax hero scaling, and scroll-triggered section reveal animations powered by Framer Motion.
- **🏨 Room Catalog**: 11 pre-seeded luxury suites, penthouses, and executive rooms with HD photo galleries, capacity badges, and real-time category filtering (AC, Non-AC, 2BHK, 3BHK).
- **🤖 24/7 AI Concierge**: Integrated Google Gemini AI chatbot (`gemini-1.5-flash-latest`) grounded in real live hotel room inventory without hallucinating prices.
- **🔒 Key-Safe Fallback**: Run and test the complete app **without needing an API key** — if `GEMINI_API_KEY` is omitted, the app uses an inventory-grounded recommendation system.
- **🛡️ Secure Booking & Overlap Detection**: Instant date-based booking with overlap validation, customization add-ons (gourmet breakfast, extra bed, late check-out), and total cost calculations.
- **🔐 JWT Authentication**: Stateless access + refresh token security with role-based access (`USER` vs `ADMIN`).
- **👑 Full Admin Portal**: Comprehensive Admin Console (`/admin`) for room catalog management (add room, active/inactive toggle, soft delete), reservation status processing (check-in, check-out, cancel), guest reviews, and Gemini AI sentiment analysis.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Backend** | Java 21, Spring Boot 3.4.3, Spring Security 6, Spring Data JPA, Hibernate |
| **Database** | H2 (Zero-dependency Dev Profile), MySQL 8.0 (Production), Flyway migrations |
| **Auth** | JWT (jjwt 0.12.6), BCrypt (strength 12), Bucket4j rate limiting |
| **AI Integration**| Google Gemini API (`gemini-1.5-flash-latest`) via Spring RestClient |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons |
| **State** | TanStack Query, Zustand, React Hook Form + Zod |
| **Infra** | Docker Compose, Maven |

---

## 🚀 Quick Start & Local Setup

SmartStay runs in **zero-dependency development mode** using an embedded H2 file database — no Docker or MySQL server required for local testing!

### Prerequisites

- **Java 21** (JDK)
- **Node.js 20+** and npm
- **Maven**

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/mandammahateja-spec/SmartStay.git
cd SmartStay
```

---

### Step 2: Start the Backend (Zero-Dependency)

The backend runs out-of-the-box using the `dev` profile.

#### 🔹 Option A: Run Without an API Key (Key-Safe Mode)
The app runs seamlessly using the grounded AI fallback system.

**PowerShell (Windows)**:
```powershell
cd backend
mvn spring-boot:run "-Dspring-boot.run.profiles=dev"
```

**Bash (Linux / macOS)**:
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

#### 🔹 Option B: Run With Your Own Gemini API Key
Provide your key as an environment variable without modifying code:

**PowerShell (Windows)**:
```powershell
cd backend
$env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
mvn spring-boot:run "-Dspring-boot.run.profiles=dev"
```

**Bash (Linux / macOS)**:
```bash
cd backend
export GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

> The API starts at **`http://localhost:8080`**. Flyway automatically creates the database schema and seeds 11 rooms with HD photography on first launch.

---

### Step 3: Start the Frontend

Open a second terminal window:

```bash
cd frontend
npm install
npm run dev
```

> The web app starts at **`http://localhost:5173`**.

---

## 🔑 Default Test Accounts (Pre-Seeded)

| Role | Email | Password | Access Rights |
|:---|:---|:---|:---|
| **Admin** | `admin@smartstay.com` | `admin123` | Full Admin Portal (`/admin`) — Manage rooms, reservations, reviews & AI Insights |
| **User** | `john@example.com` | `user123` | Customer Access (`/dashboard`) — Book rooms, view stays |
| **User** | `jane@example.com` | `user123` | Customer Access |

---

## 🤖 Google Gemini API Setup (Optional)

1. Get a free API key at [Google AI Studio](https://aistudio.google.com/apikey).
2. Set the environment variable:
   ```bash
   export GEMINI_API_KEY=AIzaSy...
   ```
3. Test connectivity at `http://localhost:8080/api/ai/health`.

---

## 🐳 Production Deployment (Docker & MySQL)

For production deployment with MySQL 8.0:

1. Create a `.env` file in the root directory:
   ```env
   MYSQL_ROOT_PASSWORD=SuperSecretPassword123!
   MYSQL_DATABASE=smartstaydb
   MYSQL_USER=smartstay
   MYSQL_PASSWORD=SmartStayPassword123!
   JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
   GEMINI_API_KEY=YOUR_OPTIONAL_GEMINI_API_KEY
   ```

2. Run Docker Compose:
   ```bash
   docker-compose up -d --build
   ```

---

## 🌐 API Reference Overview

| Method | Endpoint | Access | Description |
|:---|:---|:---|:---|
| POST | `/api/auth/signup` | Public | Register customer account |
| POST | `/api/auth/login` | Public | Authenticate and obtain JWT access + refresh tokens |
| GET | `/api/rooms` | Public | List active rooms with HD photography |
| GET | `/api/rooms/{id}` | Public | Get detailed room specifications & reviews |
| POST | `/api/rooms` | ADMIN | Add new room to catalog |
| PATCH | `/api/rooms/{id}` | ADMIN | Update room details or active/inactive status |
| DELETE | `/api/rooms/{id}` | ADMIN | Soft-delete a room |
| GET | `/api/bookings` | USER, ADMIN | View user bookings or all hotel reservations |
| POST | `/api/bookings` | USER, ADMIN | Reserve a room with date overlap check |
| PATCH | `/api/bookings/{id}/status` | ADMIN | Update stay status (`CHECKED_IN`, `CHECKED_OUT`, `CANCELLED`) |
| POST | `/api/ai/chat` | Public | Chat with Gemini AI Concierge assistant |
| GET | `/api/ai/analyze-all` | ADMIN | Run Gemini AI sentiment analysis on guest reviews |

---

## 📄 License

This project is licensed under the MIT License.
