PulseCRM – MERN Sales & Customer Relationship Platform

PulseCRM is a full-stack Customer Relationship Management (CRM) application built using the MERN stack. It provides a centralized workspace for managing customer leads, tracking sales opportunities, recording follow-up activities, and monitoring sales performance.

The application is designed to simplify everyday sales operations by keeping customer information, deal progress, and sales activities organized in one place.

GitHub Repository: https://github.com/ArjunDeokhile/pulsecrm-mern

1. Features and Functionality

Lead & Contact Management: Create, search, filter, update, and archive customer and prospect records.

Deal Pipeline Tracking: Track sales opportunities across different stages: New, Qualified, Proposal, Won, and Lost.

Activity & Follow-Up Logs: Maintain records of customer calls, meetings, notes, and follow-up activities.

Dashboard Metrics: View active deals, sales conversion summaries, and recent sales activities.

Authentication & Access Control: Protected backend API routes and role-aware workflows for sales representatives and managers.

REST API Integration: Connect the React frontend with the Express backend for application data and operations.

2. Technologies Used

Component

Technologies

Frontend

React.js, JavaScript (ES6+), HTML5, CSS3

Backend

Node.js, Express.js

Database

MongoDB, Mongoose

API

REST APIs

Authentication

JWT, bcrypt (where configured)

Development Tools

npm, Git, GitHub, PowerShell

Configuration

Environment variables using .env

## 3. Application Architecture

The project is organized into separate Backend and Frontend directories.

```text
PulseCRM-MERN-Sales-Customer-Relationship-Platform-main/
│
├── Backend/
│   ├── models/
│   │   └── Product.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── Components/
│   │   │   ├── FormPage/
│   │   │   │   ├── FormPage.css
│   │   │   │   └── FormPage.jsx
│   │   │   │
│   │   │   ├── LoginPage/
│   │   │   │   ├── LoginPage.css
│   │   │   │   └── LoginPage.jsx
│   │   │   │
│   │   │   ├── TableView/
│   │   │   │   ├── TableView.css
│   │   │   │   └── TableView.jsx
│   │   │   │
│   │   │   └── Visualization/
│   │   │       ├── Visualization.css
│   │   │       └── Visualization.jsx
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── App.test.js
│   │   ├── firebase.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── requirements.txt
├── .gitignore
├── image.png
├── image-1.png
├── image-2.png
├── image-3.png
├── image-4.png
├── image-5.png
├── LICENSE
├── MongoDB Screenshot.png
└── README.md
```

### Architecture Overview

- **Backend:** Contains the Express server, MongoDB-related product model, and backend dependencies.
- **Frontend:** Contains the React application, reusable components, page-specific styling, Firebase configuration, and application entry points.
- **Components:** Organized into FormPage, LoginPage, TableView, and Visualization modules.
- **Project Configuration:** Includes package configuration files, Python requirements, and Git ignore rules.
- **Documentation & Screenshots:** Contains the README files, application screenshots, and project license.

*Note: Environment files (`.env`) and `node_modules` directories are excluded from the architecture listing because they contain local configuration and installed dependencies rather than project source code.*

4. Setup and Installation

Prerequisites

Make sure the following are installed:

Node.js and npm

MongoDB (local installation or MongoDB Atlas account)

Git

Step 1: Clone the Repository

git clone https://github.com/ArjunDeokhile/pulsecrm-mern.git
cd pulsecrm-mern

Step 2: Install Backend Dependencies

cd backend
npm install

Step 3: Configure Environment Variables

Create a .env file inside the backend directory and configure the required variables.

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Replace the placeholder values with your MongoDB connection string and a secure JWT secret.

Step 4: Install Frontend Dependencies

Open another terminal:

cd frontend
npm install

5. Running the Application

The frontend and backend run independently during development.

Start the Backend:

cd backend
npm start

Start the Frontend:

cd frontend
npm start

The React development server typically runs at:

http://localhost:3000

The backend runs at:

http://localhost:5000

Make sure the backend and database are running before using features that require server-side data.

Note: Use the start scripts defined in the respective package.json files. If the backend uses a development script such as npm run dev, use that instead.

6. Application Screenshots

The following screenshots demonstrate the application's interface and major features.






![Sign In](image.png)




![Input Details](image-1.png)




![Dashboard](image-2.png)




![Visualization](image-3.png)




![CSV](image-4.png)




![Successful Connection](image-5.png)




![MongoDB](<MongoDB Screenshot.png>)

7. AI-Assisted Development Experience – Code0

Code0 was used as an AI-assisted development environment during the development of PulseCRM. It helped with understanding the project structure, working through implementation requirements, and identifying issues during development.

Rather than relying entirely on generated code, I used the suggestions as a starting point and reviewed the changes against the application's existing structure and functionality.

Specific Development Tasks Performed Using Code0

Project Structure Analysis: Explored the existing frontend and backend directories to understand how React components, Express routes, controllers, and database models were organized.

Frontend Component Development: Used AI assistance to work on React components and improve the organization of application pages and reusable UI elements.

REST API Integration: Worked through frontend-to-backend communication, including API requests and handling application responses.

Backend Debugging: Used AI assistance to investigate backend errors, review API logic, and troubleshoot issues involving database connectivity and server responses.

Code Review and Refinement: Reviewed generated suggestions, corrected implementation issues, and refined code to maintain consistency across the application.

Overall Experience

Using Code0 made it easier to explore unfamiliar parts of the codebase and work through development issues. It was particularly useful for understanding how different application components interacted with each other.

The experience also highlighted the importance of reviewing AI-generated code, testing implementations, and understanding the changes rather than accepting suggestions without verification.

8. Future Improvements

Some areas that could be extended in future versions include:

Advanced sales analytics and reporting.

Automated follow-up reminders.

Email integration for customer communication.

Improved role-based permissions.

Exporting sales reports in CSV or PDF format.

9. Conclusion

PulseCRM brings essential sales and customer management activities into a single application. Building it provided practical experience with the MERN stack, REST API integration, database operations, frontend development, and AI-assisted software development using Code0.

Developed by: Arjun Deokhile
Technology Stack: MongoDB, Express.js, React.js, Node.js