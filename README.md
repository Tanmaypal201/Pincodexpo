# Pincode Expo

A simple full-stack application that lets users search for Bengaluru area details by entering a pincode.

## Features

- Search by pincode
- Backend API using Express
- Frontend UI using Next.js
- Filters only Bengaluru-related post office data
- Clean and simple interface

## Tech Stack

- Frontend: Next.js
- Backend: Node.js + Express
- API Used: India Post pincode API

## Project Structure

```bash
pincodeexpo/
├── client/                # Next.js frontend
│   ├── src/
│   ├── package.json
│   └── README.md
├── server/                # Express backend
│   ├── controllers/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── README.md
└── .gitignore
```

## Backend Setup

Go to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node index.js
```

The backend runs on:

```bash
http://localhost:3000
```

API route:

```bash
http://localhost:3000/api/pincode/:pincode
```

Example:

```bash
http://localhost:3000/api/pincode/560001
```

## Frontend Setup

Go to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open in browser:

```bash
http://localhost:3001
```

## Example Response

```json
{
  "area": [
    {
      "Name": "HSR Layout",
      "District": "Bengaluru",
      "State": "Karnataka"
    }
  ]
}
```

## Notes

- The backend currently filters only entries where the district is Bengaluru or Bangalore.
- If the pincode is invalid or no matching result is found, the API returns an error response.

## License

This project is for educational/demo purposes.
