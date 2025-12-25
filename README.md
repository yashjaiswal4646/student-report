# Student Speaking Assessment Report Page

## How to Run the Project

### 1. Run Backend
Open terminal and run the following commands:

cd backend
node server.js

### 2. Run Frontend
Open terminal and run the following commands:

cd frontend
npm run dev


## Where the Scores Are Stored

backend/data.json

## How Feedback Logic Works

Feedback is generated based on the overall score using simple conditions:

If score is 8 or above
→ "Excellent performance with strong control."

If score is between 6 and 7
→ "Good performance with minor inaccuracies."

If score is below 6
→ "Needs improvement."
