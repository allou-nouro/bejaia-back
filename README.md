# Room API Documentation

## Overview

This project is a simple REST API built with `Express` and `MongoDB` using `Mongoose`.
It manages rooms for farm or poultry environments.

Each room contains:
- Basic information about the device and location
- Current room climate values
- Target room climate values entered by the user when creating the room

## Technologies

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv

## Project Structure

```text
hackBack/
  .env
  .gitignore
  package.json
  README.md
  src/
    app.js
    server.js
    config/
      db.js
    controllers/
      roomController.js
    models/
      Room.js
    routes/
      roomRoutes.js
```

## Environment Variables

Create a `.env` file in the project root:

```env
MONGO=mongodb://marketproject499_db_user:zaki..lell@ac-rwx1ecd-shard-00-00.lix1wky.mongodb.net:27017,ac-rwx1ecd-shard-00-01.lix1wky.mongodb.net:27017,ac-rwx1ecd-shard-00-02.lix1wky.mongodb.net:27017/?ssl=true&replicaSet=atlas-11zkzs-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0
PORT=3000
```

## Installation

Install dependencies:

```bash
npm install
```

## Run The Project

Production mode:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

## Base URL

```text
http://localhost:3000
```

## Room Model

Each room document contains:

```json
{
  "device_id": "ST-001",
  "location": "Farm-01",
  "type": "Poultry",
  "target": {
    "temperature": 38,
    "humidity": 60,
    "status": "active"
  }
}
```

## Allowed Status Values

The field `status` accepts only:

- `active`
- `inactive`
- `maintenance`

## API Endpoints

### 1. Health Check

#### Request

```http
GET /
```

#### Response

```json
{
  "message": "Room API is running"
}
```

### 2. Add Room

#### Request

```http
POST /api/rooms/add
Content-Type: application/json
```

#### Body

```json
{
  "device_id": "ST-001",
  "location": "Farm-01",
  "type": "Poultry",
  "target": {
    "temperature": 38,
    "humidity": 60,
    "status": "active"
  }
}
```

#### Success Response

```json
{
  "message": "Room created successfully",
  "room": {
    "_id": "ROOM_ID",
    "device_id": "ST-001",
    "location": "Farm-01",
    "type": "Poultry",
    "current": {
      "temperature": 0,
      "humidity": 0,
      "status": "inactive"
    },
    "target": {
      "temperature": 38,
      "humidity": 60,
      "status": "active"
    },
    "createdAt": "2026-04-18T00:00:00.000Z",
    "updatedAt": "2026-04-18T00:00:00.000Z"
  }
}
```

### 3. Get All Rooms

#### Request

```http
GET /api/rooms
```

#### Success Response

```json
{
  "count": 1,
  "rooms": [
    {
      "_id": "ROOM_ID",
      "device_id": "ST-001",
      "location": "Farm-01",
      "type": "Poultry",
      "current": {
        "temperature": 42,
        "humidity": 65,
        "status": "active"
      },
      "target": {
        "temperature": 38,
        "humidity": 60,
        "status": "active"
      },
      "createdAt": "2026-04-18T00:00:00.000Z",
      "updatedAt": "2026-04-18T00:00:00.000Z"
    }
  ]
}
```

### 4. Update Target Only

#### Request

```http
PATCH /api/rooms/:id/target
Content-Type: application/json
```

#### Body Prompt For Target

```json
{
  "target": {
    "temperature": 39,
    "humidity": 62,
    "status": "active"
  }
}
```

You can also send:

```json
{
  "targetTemperature": 39,
  "targetHumidity": 62,
  "targetStatus": "active"
}
```

### 5. Update Current Only

#### Request

```http
PATCH /api/rooms/:id/current
Content-Type: application/json
```

#### Body Prompt For Current

```json
{
  "current": {
    "temperature": 34,
    "humidity": 58,
    "status": "active"
  }
}
```

You can also send:

```json
{
  "currentTemperature": 34,
  "currentHumidity": 58,
  "currentStatus": "active"
}
```

## Alternative Add Format

The API also supports a simplified body format:

```json
{
  "device_id": "ST-001",
  "location": "Farm-01",
  "type": "Poultry",
  "targetTemperature": 38,
  "targetHumidity": 60,
  "targetStatus": "active"
}
```

This will be converted automatically to:
- `target`

The `current` values are created automatically as:

```json
{
  "temperature": 0,
  "humidity": 0,
  "status": "inactive"
}
```

## Validation Notes

- `device_id` is required and unique
- `location` is required
- `type` is required
- `target.temperature` is required
- `target.humidity` is required
- `target.status` is required

## Test With cURL

### Add Room

```bash
curl -X POST http://localhost:3000/api/rooms/add \
  -H "Content-Type: application/json" \
  -d "{\"device_id\":\"ST-001\",\"location\":\"Farm-01\",\"type\":\"Poultry\",\"target\":{\"temperature\":38,\"humidity\":60,\"status\":\"active\"}}"
```

### Get Rooms

```bash
curl http://localhost:3000/api/rooms
```

## Notes

- The API connects to MongoDB using the value inside `.env`
- The server starts on port `3000` unless another port is provided
- MongoDB connection starts before the Express server listens
