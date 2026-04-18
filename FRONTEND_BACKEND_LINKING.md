# Frontend Backend Linking Documentation

## Overview

This project uses:

- Backend: `C:\Users\zaidr\bejaia-back`
- Frontend: `C:\Users\zaidr\OneDrive\Desktop\hakathonee`

The frontend communicates with the backend through REST API requests.

This backend also stores the state of the dashboard buttons:

- `ventilation`
- `irrigation`
- `lighting`
- `heating`

## Architecture

The connection flow is:

```text
Frontend (React)
http://localhost:3000
        |
        v
Backend (Express)
http://localhost:5000
        |
        v
MongoDB
```

## Backend Configuration

Backend environment file:

`C:\Users\zaidr\bejaia-back\.env`

Current important variables:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
MONGO=your_mongodb_connection_string
```

### What each variable does

- `PORT=5000`
  The backend runs on port `5000`

- `CLIENT_ORIGIN=http://localhost:3000`
  This allows the React frontend running on port `3000` to call the backend

- `MONGO=...`
  MongoDB connection string used by the backend

## Backend CORS Logic

The backend allows the frontend to connect in:

`src/app.js`

It adds these headers:

- `Access-Control-Allow-Origin`
- `Access-Control-Allow-Methods`
- `Access-Control-Allow-Headers`

This is required so the browser accepts requests from the frontend to the backend.

## Frontend Configuration

Frontend environment file:

`C:\Users\zaidr\OneDrive\Desktop\hakathonee\.env`

Current variable:

```env
REACT_APP_API_BASE_URL=http://localhost:5000
```

### What it does

This tells the React app that all API calls should go to:

```text
http://localhost:5000
```

## Frontend API File

The frontend sends requests from:

`src/data/dashboardApi.js`

This file uses:

```js
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
```

Then it builds requests like:

- `GET /api/rooms`
- `POST /api/rooms/add`
- `PATCH /api/rooms/:id/target`
- `PATCH /api/rooms/:id/current`
- `DELETE /api/rooms/:id`
- `GET /api/controls`
- `PATCH /api/controls/:controlName`

## Connected Endpoints

### 1. Get all rooms

```http
GET http://localhost:5000/api/rooms
```

Used in:

- Dashboard page
- Rooms page

### 2. Create room

```http
POST http://localhost:5000/api/rooms/add
```

Example body:

```json
{
  "device_id": "ST-001",
  "location": "Greenhouse A",
  "type": "Poultry",
  "targetTemperature": 24,
  "targetHumidity": 55,
  "targetStatus": "active"
}
```

### 3. Update room target

```http
PATCH http://localhost:5000/api/rooms/:id/target
```

Example body:

```json
{
  "targetTemperature": 26,
  "targetHumidity": 60,
  "targetStatus": "maintenance"
}
```

### 4. Update room current

```http
PATCH http://localhost:5000/api/rooms/:id/current
```

Example body:

```json
{
  "currentTemperature": 23,
  "currentHumidity": 52,
  "currentStatus": "active"
}
```

### 5. Delete room

```http
DELETE http://localhost:5000/api/rooms/:id
```

### 6. Get all dashboard button states

```http
GET http://localhost:5000/api/controls
```

Example response:

```json
{
  "message": "Controls fetched successfully",
  "settings": {
    "_id": "CONTROL_SETTINGS_ID",
    "key": "main-dashboard",
    "controls": [
      {
        "name": "ventilation",
        "label": "Ventilation",
        "enabled": true,
        "statusText": "Active"
      },
      {
        "name": "irrigation",
        "label": "Irrigation",
        "enabled": true,
        "statusText": "Active"
      },
      {
        "name": "lighting",
        "label": "Lighting",
        "enabled": false,
        "statusText": "Inactive"
      },
      {
        "name": "heating",
        "label": "Heating",
        "enabled": false,
        "statusText": "Inactive"
      }
    ]
  }
}
```

### 7. Update one dashboard button state

```http
PATCH http://localhost:5000/api/controls/:controlName
Content-Type: application/json
```

Allowed values for `:controlName`:

- `ventilation`
- `irrigation`
- `lighting`
- `heating`

Example body:

```json
{
  "enabled": true
}
```

## Files Responsible For The Linking

### Backend

- `src/app.js`
  Handles Express setup and CORS headers

- `src/routes/roomRoutes.js`
  Defines the API routes

- `src/controllers/roomController.js`
  Contains CRUD logic

- `src/routes/controlRoutes.js`
  Defines dashboard control routes

- `src/controllers/controlController.js`
  Handles dashboard button state logic

- `src/models/ControlSettings.js`
  Stores dashboard button states in MongoDB

- `src/server.js`
  Starts the backend server

### Frontend

- `src/data/dashboardApi.js`
  Sends requests to the backend

- `src/pages/RoomsPage.js`
  Uses create, update, delete, and fetch operations

- `src/pages/DashboardPage.js`
  Uses fetch operation to load rooms

## Frontend Code For The Buttons

Inside:

`src/data/dashboardApi.js`

add:

```js
const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

export async function fetchControls() {
  const response = await fetch(`${API_BASE_URL}/api/controls`);

  if (!response.ok) {
    throw new Error("Failed to fetch controls");
  }

  const data = await response.json();
  return data.settings.controls;
}

export async function updateControl(controlName, enabled) {
  const response = await fetch(`${API_BASE_URL}/api/controls/${controlName}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ enabled }),
  });

  if (!response.ok) {
    throw new Error(`Failed to update ${controlName}`);
  }

  const data = await response.json();
  return data.settings.controls;
}
```

Inside:

`src/pages/DashboardPage.js`

connect the buttons like this:

```js
import { useEffect, useState } from "react";
import { fetchControls, updateControl } from "../data/dashboardApi";

export default function DashboardPage() {
  const [controls, setControls] = useState([]);

  useEffect(() => {
    async function loadControls() {
      const data = await fetchControls();
      setControls(data);
    }

    loadControls();
  }, []);

  async function handleToggle(controlName, enabled) {
    const updatedControls = await updateControl(controlName, enabled);
    setControls(updatedControls);
  }

  return (
    <div>
      {controls.map((control) => (
        <div key={control.name}>
          <h3>{control.label}</h3>
          <p>{control.statusText}</p>
          <input
            type="checkbox"
            checked={control.enabled}
            onChange={(event) =>
              handleToggle(control.name, event.target.checked)
            }
          />
        </div>
      ))}
    </div>
  );
}
```

This means:

- the page loads the saved states from MongoDB
- clicking a switch sends a `PATCH` request
- refreshing the page keeps the same state

## How To Run The Connection

### 1. Start backend

Inside:

`C:\Users\zaidr\bejaia-back`

Run:

```bash
npm run dev
```

Expected backend URL:

```text
http://localhost:5000
```

### 2. Start frontend

Inside:

`C:\Users\zaidr\OneDrive\Desktop\hakathonee`

Run:

```bash
npm start
```

Expected frontend URL:

```text
http://localhost:3000
```

## How To Verify The Link

### Backend check

Open:

```text
http://localhost:5000/
```

Expected response:

```json
{
  "message": "Room API is running"
}
```

### Frontend check

Open the Rooms page and:

1. Fill the create form
2. Click `Create Room`
3. Confirm that:
   - success feedback appears
   - the room is added to the list

If this happens, the frontend is correctly linked to the backend.

## Common Problems

### Failed to fetch

Possible reasons:

- backend is not running
- frontend is not running on `http://localhost:3000`
- `.env` changed but frontend was not restarted
- wrong `CLIENT_ORIGIN`

### Fix

If frontend runs on another port like `3001`, update backend `.env`:

```env
CLIENT_ORIGIN=http://localhost:3001
```

Then restart the backend.

If frontend `.env` changes, restart the frontend too.

## Summary

The link works like this:

- Frontend sends requests from `dashboardApi.js`
- Requests go to `http://localhost:5000`
- Backend accepts requests from `http://localhost:3000`
- Backend processes CRUD through `/api/rooms`
- Backend stores button states through `/api/controls`
- MongoDB stores the data
