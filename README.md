# BlogSpace - Blog Management System

A full-stack Blog Management System built using **Django**, **Django REST Framework**, and **React.js**. The application enables users to create and manage blog posts, interact through comments, and provides secure authentication and role-based access control.

---

## Project Overview

The system allows authenticated users to create, view, update, and delete their own blog posts, browse blog posts created by other users, and add, edit, and delete their own comments. Administrators can create and manage users through the Django Admin dashboard, while role-based access control ensures that users can modify only the content they have created.

---

## Features

- JWT-based user authentication
- Create, view, update, and delete blog posts
- View blog posts created by other users
- Add, edit, and delete comments
- Users can modify only their own posts and comments
- Role-Based Access Control (RBAC)
- Administrators can create and manage users through Django Admin

---

## Technologies Used

### Backend

- Python
- Django
- Django REST Framework
- SimpleJWT
- SQLite3

### Frontend

- React.js
- Vite
- Bootstrap 5
- Axios
- React Router DOM

---

## Project Structure

```text
blog-management-system/

│── backend/
│   ├── blog/
│   ├── users/
│   ├── config/
│   ├── manage.py
│   └── requirements.txt

│── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
```

---

## Database Models

### User

Uses Django's built-in User model for authentication and user management.

### BlogPost

Stores blog post details such as the title, content, author, and timestamps.

### Comment

Stores comments made by users on blog posts and links each comment to its author and the corresponding blog post.

---

## Authentication

The application uses JWT (JSON Web Token) authentication.

After a successful login, the access token and refresh token are stored in the browser. These tokens are used to access protected API endpoints.

---

## Authorization

The application uses Role-Based Access Control (RBAC).

- Regular users can create, edit, and delete only their own blog posts and comments.
- All users can view blog posts and comments created by others.
- Administrators can create and manage users through Django Admin.
- Administrators have read-only access to the blog interface.

---

## Frontend Setup

### Clone Repository

```bash
git clone https://github.com/sravan-0007/blog-management-system.git
cd blog-management-system
```

### Navigate to Frontend

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Run Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Backend Setup

### Navigate to Backend

```bash
cd backend
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / macOS

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Apply Migrations

```bash
python manage.py migrate
```

### Create Superuser

```bash
python manage.py createsuperuser
```

### Start Backend Server

```bash
python manage.py runserver
```

Backend runs on:

```text
http://localhost:8000
```

---

## Administrator Access

Administrators can create and manage users through Django Admin.

Admin URL:

```text
http://localhost:8000/admin/
```

The React application provides an **Admin Panel** link that opens the Django Admin dashboard. If no Django Admin session exists, administrators will be prompted to log in.

---

## Testing

- Frontend tested manually
- Backend APIs tested using Postman
- JWT authentication verified
- RBAC permissions verified
- Production build generated successfully using:

```bash
npm run build
```

---
