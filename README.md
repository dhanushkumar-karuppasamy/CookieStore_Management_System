# 🍪 Cookie Store Management System

A production-ready **full-stack retail operations platform** built with **Spring Boot 3** and **React 18**.
Implements secure authentication, role-based access control, inventory management, order lifecycle tracking, and production workflows.

Designed with clean architecture principles, layered service separation, and scalable REST APIs.

---

## 🚀 Core Features

* **JWT Authentication & RBAC (8 Roles)**
* **Cookie Catalog** (Search, Filter, Pagination, CRUD)
* **Order Management** (Cart → Status Workflow → Delivery)
* **Inventory Tracking** (Low-stock alerts, Restock)
* **Production Scheduling** (Batch lifecycle management)
* **Dashboard Analytics**
* **Swagger API Docs**
* Responsive UI + Dark/Light Mode

---

## 🏗 Architecture

```
React (8081)  ⇄  Spring Boot (8080)  ⇄  MySQL (3306)
```

* Stateless REST APIs
* JWT Filter-based security
* Layered architecture (Controller → Service → Repository → DB)
* Clean DTO separation
* Global exception handling

---

## 🛠 Tech Stack

### Backend

* Java 17
* Spring Boot 3
* Spring Security
* Spring Data JPA
* MySQL 8
* JWT (JJWT)
* Maven

### Frontend

* React 18
* React Router
* Axios
* Framer Motion
* Jest

---

## ⚙️ Setup

### 1️⃣ Backend

```bash
cd springapp
./mvnw spring-boot:run
```

Runs on:
`http://localhost:8080`

Swagger:
`http://localhost:8080/swagger-ui.html`

---

### 2️⃣ Frontend

```bash
cd reactapp
npm install
npm start
```

Runs on:
`http://localhost:8081`

---

## 🔐 Default Credentials

Password for all users: `Password123!`

* `admin@cookiestore.com`
* `manager@cookiestore.com`
* `headbaker@cookiestore.com`
* `baker@cookiestore.com`
* `inventory@cookiestore.com`
* `sales@cookiestore.com`
* `customer1@cookiestore.com`

---

## 📂 Project Structure

```
springapp/
 ├── controller/
 ├── service/
 ├── repository/
 ├── model/
 ├── dto/
 └── configuration/

reactapp/
 ├── components/
 ├── pages/
 ├── context/
 ├── services/
 └── tests/
```

---

## 🔒 Role Matrix (RBAC)

| Role              | Orders | Inventory | Production | Cookies CRUD |
| ----------------- | ------ | --------- | ---------- | ------------ |
| Admin             | All    | Yes       | Yes        | Yes          |
| Manager           | All    | Yes       | Yes        | Yes          |
| Head Baker        | Own    | No        | Yes        | No           |
| Baker             | Own    | No        | Yes        | No           |
| Inventory Manager | Own    | Yes       | No         | No           |
| Sales             | All    | No        | No         | No           |
| Customer          | Own    | No        | No         | No           |

---

## 🧪 Testing

Backend:

```bash
./mvnw test
```

Frontend:

```bash
npm test
```

---

## 📌 Production Notes

* Change `ddl-auto` to `validate`
* Use environment variables for DB + JWT secret
* Enable HTTPS
* Configure proper CORS origins
* Add centralized logging (ELK / OpenTelemetry recommended)

---

## 📈 Engineering Highlights

* Clean layered architecture
* Stateless authentication
* Enum-driven workflow states
* DTO-based API contracts
* Pagination & filtering
* Production-ready security config

---

**Built for scalability, clarity, and maintainability.**
