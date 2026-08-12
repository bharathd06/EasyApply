# ⚡ EasyApply - College Placement Portal

EasyApply is a full-stack, responsive web application designed to streamline the college campus placement process. It connects students and training & placement officers (admins) on a unified platform to manage job postings, student profiles, and placement tracking.

---

## 🌟 Key Features

### 👨‍💼 For Admins (Training & Placement Officers)
- **Interactive Dashboard:** Live analytics and statistics on total jobs, total applications, and placed students.
- **Job Management:** Create, update, and delete job postings with custom criteria (CGPA, backlogs limit, branch constraints).
- **JD Uploads:** Attach PDF Job Descriptions directly to listings.
- **Application Tracker:** Review student applications, download resumes, and update application status (Pending, Shortlisted, Selected, Rejected).
- **Student Directory:** View and manage student profile details and track their placement statuses.

### 🎓 For Students
- **Profile Management:** Set up profiles with academic details (CGPA, backlogs, percentage in 10th/12th), contact information, and resume uploads.
- **Job Discovery:** Browse list of open job postings tailored to eligibility constraints.
- **Application Portal:** Apply to eligible jobs in one click.
- **Application Status:** Track application progress in real-time.

---

## 🛠️ Technology Stack

- **Frontend:** React.js, React Router, Axios, Vanilla CSS (Premium Dark Mode with Glassmorphism, tailored animations)
- **Backend:** Spring Boot (Java), Spring Security, JWT (JSON Web Tokens) for authentication, Spring Data JPA
- **Database:** MySQL
- **Tooling:** Maven Wrapper (`mvnw`), Node.js (`npm`)

---

## 🚀 Quick Start Guide

### Prerequisites
Make sure you have the following installed:
- **Java SE Development Kit (JDK 17+)**
- **Node.js (v18+)**
- **MySQL Server**

### 1. Database Configuration
1. Open your MySQL client and create the database:
   ```sql
   CREATE DATABASE placement_db;
   ```
2. By default, the application connects using:
   - **URL:** `jdbc:mysql://localhost:3306/placement_db`
   - **Username:** `root`
   - **Password:** `root`
   *(To change credentials, update [application.properties](demo/src/main/resources/application.properties))*

### 2. Run the Application (The Easy Way)
If you are on Windows, simply double-click the **`run_application.bat`** file in the project root directory. This will start the backend, start the frontend, and open the application in your default browser.

### 3. Run Manually

#### Backend (Spring Boot)
```bash
cd demo
./mvnw spring-boot:run
```
*Runs on `http://localhost:8080`*

#### Frontend (React)
```bash
cd Placement-frontend/frontend
npm install
npm start
```
*Runs on `http://localhost:3000`*

---

## 🔑 Preseeded Admin Credentials

For testing and demonstration, use the pre-configured admin account:
- **Email:** `admin@rvce.edu.in`
- **Password:** `password`

---

## 📁 Project Structure

```text
PlacementApplication/
├── demo/                       # Spring Boot Backend
│   ├── src/
│   │   └── main/java/com/CollegePlacement/
│   │       ├── config/         # Security & JWT Configuration
│   │       ├── controller/     # REST Endpoints
│   │       ├── entity/         # JPA Entities (Database Tables)
│   │       ├── repository/     # Spring Data JPA Repositories
│   │       └── service/        # Business Logic Layers
│   └── pom.xml                 # Maven Dependencies
│
├── Placement-frontend/         # React Frontend
│   └── frontend/
│       ├── src/
│       │   ├── api/            # API Call Utilities
│       │   ├── components/     # Reusable UI Elements (NavBar, etc.)
│       │   ├── pages/          # Student and Admin Dashboards & Login pages
│       │   └── App.js          # Routes Configuration
│       └── package.json        # Frontend Dependencies
│
└── run_application.bat         # Single-click run script
```
