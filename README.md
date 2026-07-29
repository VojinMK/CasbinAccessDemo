# CasbinAccessDemo  
### Dynamic RBAC & ABAC Authorization in ASP.NET Core Using Casbin.NET

**CasbinAccessDemo** is a demonstration project that showcases how modern, policy-based authorization can be implemented in ASP.NET Core using **Casbin.NET**.  
The project explores both **RBAC (Role-Based Access Control)** and **ABAC (Attribute-Based Access Control)** models, allowing dynamic permission updates without restarting the application.

The solution includes a simple React frontend that makes it easy to test roles, attributes, and policies in real time.

---

## Key Features

- **RBAC authorization** based on roles (`admin`, `user`, `none`)
- **ABAC authorization** using user attributes (e.g., `Role`, `IsRegisteredUser`)
- **Dynamic policy management** (add/remove/update permissions at runtime)
- **Two storage adapters:**
  - File-based (`policy.csv`)
  - SQLite Database (EF Core)
- **Admin panel** for managing users, roles, and policies
- **React UI** for testing access scenarios
- **Simulated authentication** to focus purely on authorization logic

---

## Technologies Used

### Backend
- ASP.NET Core Web API  
- Casbin.NET (RBAC + ABAC)  
- Entity Framework Core  
- SQLite  
- Swagger  

### Frontend
- React.js  
- Context API  
- Fetch API  

---

## Project Structure Overview

### Backend
- **Controllers** – RBAC and ABAC endpoints  
- **CasbinAuthorizationService** – central access-control logic  
- **model.conf / policy.csv** – Casbin model and rules  
- **Database Adapter** – SQLite implementation for policies  
- **File Adapter** – CSV-based rule storage  

### Frontend
- **Login page** – role simulation  
- **Admin dashboard** – manage users, roles, and policies  
- **User profile page**  
- **ABAC test page**

---

## Roles in the System

| Role  | Description |
|-------|-------------|
| **admin** | Full access: manage users, roles, and policies |
| **user**  | Can view/update only own profile |
| **none**  | Basic access; About page only |

---

## Description

This project was developed as part of research and hands-on practice with modern authorization systems.

I implemented:

- Integration of **Casbin.NET** in ASP.NET Core Web API  
- **RBAC and ABAC** models with both File and SQLite adapters  
- Custom policy models, rule management APIs, and authorization flow  
- React-based UI for managing users, roles, and permissions  
- Complete end-to-end authorization testing environment  
- Documentation of how Casbin models, policies, and adapters work internally (docs folder)

---

## Frontend Note

The frontend was intentionally kept simple and was developed primarily to demonstrate and test the backend authorization functionality.

The main focus of this project was **backend development**, including the implementation of RBAC and ABAC models, dynamic policy management, Casbin integration, storage adapters, and secure API authorization flows.

The React interface serves as a practical presentation layer for testing users, roles, attributes, and access policies in real time.

## Admin Page Preview

![Admin Page](docs/UI%20Pictures/admin.png)

---

This project helped me build a deep understanding of **policy-based authorization, access-control models, and secure API architecture**.
