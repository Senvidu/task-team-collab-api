# Task & Team Collaboration API

A Node.js + Express + MongoDB REST API with JWT auth, role-based access, Socket.IO notifications, comments, activity logs, and reporting.

## Quick Start
```bash
# 1) Copy .env
cp .env.example .env

# 2) Install deps
npm install

# 3) Run
npm run dev
```

MongoDB must be running locally or update `MONGODB_URI` in `.env`.

## Roles
- Admin: manage users & teams, full access
- Manager: manage tasks within their team(s)
- Employee: update status of own tasks, comment

## API Outline
- Auth: `/api/auth/register`, `/api/auth/login`
- Users: `/api/users/assign-team`
- Teams: `/api/teams`
- Tasks: `/api/tasks`
- Comments: `/api/comments`
- Reports: `/api/reports`

## Postman
Import the collection in `/postman/Task-Team-API.postman_collection.json`.

## 🔔 Testing Real-Time Notifications

This project supports **live notifications** (via Socket.IO) when:
- A task is **assigned** to a user
- A task’s **status changes**
- A **comment** is added

You can test these using the included `notification tester` client.




## Changelog
- Init dev branch.
