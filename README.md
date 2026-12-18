 hotelbooking_mern

StayEase – Hotel Booking Application
1. Project Description

StayEase is a hotel booking web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application aims to provide users with a convenient platform to explore hotels, view hotel details, check room availability, and make hotel reservations.

 2. Features and Functionality

- User registration and login.
- User-friendly hotel booking interface.
- Browse available hotels.
- View hotel details.
- Check room availability.
- Book hotel rooms.
- Manage booking information.

Note: Features will be updated as they are implemented and tested.

3. Technologies Used

Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Vite
- 
 Backend
- Node.js
- Express.js

 Database
- MongoDB

 Development Tools
- Visual Studio Code
- Git
- GitHub
- Code0 (AI-assisted development)

 4. Application Architecture

StayEase follows a client-server architecture.

Frontend – React.js
- Displays the user interface.
- Handles user interactions.
- Sends requests to the backend API.

Backend – Node.js and Express.js
- Handles API requests.
- Processes application logic.
- Communicates with the database.

Database – MongoDB
- Stores user information.
- Stores hotel details.
- Stores booking information.

 Application Flow

User → React Frontend → Express API → MongoDB Database

 5. Setup and Installation

 Prerequisites

Install the following software:

- Node.js and npm
- MongoDB
- Git
- Visual Studio Code

 Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd StayEase
```

 Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

Step 3: Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

 6. Instructions to Run the Application

Start the Backend Server

```bash
cd server
npm run dev
```

 Start the Frontend Application

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed in the terminal (usually http://localhost:5173).

 Environment Configuration

Create a .env file inside the server folder and configure the required environment variables.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your actual variable names from the backend code. Never upload .env or real credentials to GitHub.

7. Screenshots and Demonstration

Screenshots of the application will be included to demonstrate the user interface and application functionality.

Screenshots
- Home Page
- Hotel Listing Page
- Hotel Details Page
- Login and Registration Page
- Booking Page
 Demonstration Video

Demo Video: Add your video link here.
 8. AI Development Experience – Code0

During the development of StayEase, I used Code0 as an AI-assisted development tool to support the application development process.

Code0 helped me understand the project structure, generate code suggestions, identify errors, and improve the overall development workflow.

Using AI assistance helped me learn how different parts of a MERN stack application work together and how to approach real-world software development tasks.
 9. Specific Tasks Where Code0 Was Used

1. Project Structure Generation: Used Code0 to assist in generating the initial MERN stack project structure, including frontend and backend folders.

2. Frontend Development: Used Code0 to assist in creating React components, designing the hotel booking interface, and improving the user experience.

3. Backend API Development: Used Code0 for guidance in creating Express.js API routes for handling hotel information and booking operations.

4. Database Integration: Used Code0 for guidance on connecting MongoDB with the backend and understanding database models for users, hotels, and bookings.

5. Debugging and Error Fixing: Used Code0 to identify coding errors, troubleshoot frontend and backend issues, and improve application functionality.

10. GitHub Repository

GitHub Repository: 

 11. Conclusion

StayEase is a practical full-stack web development project that demonstrates the use of the MERN stack to develop a hotel booking application.

This project helped me improve my understanding of frontend development, backend APIs, database integration, debugging, and AI-assisted software development.
