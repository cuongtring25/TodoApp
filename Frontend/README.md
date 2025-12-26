[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)

# To-Do App – Preliminary Assignment Submission

⚠️ Please complete **all sections marked with the ✍️ icon** — these are required for your submission.

👀 Please Check ASSIGNMENT.md file in this repository for assignment requirements.

## 🚀 Project Setup & Usage

**How to install and run your project:**  
✍️  
Example (replace with your actual steps)
- `npm run build`
- `npm run start`

## 🔗 Deployed Web URL or APK file

✍️ [Paste your link here]

## 🎥 Demo Video

**Demo video link (≤ 2 minutes):**  
📌 **Video Upload Guideline:** when uploading your demo video to YouTube, please set the visibility to **Unlisted**.
  
- “Unlisted” videos can only be viewed by users who have the link.
- The video will not appear in search results or on your channel.
- Share the link in your README so mentors can access it.

## 💻 Project Introduction
### a. Overview
The ToDo app is a straightforward tool designed to help you manage tasks. Whether you're handling work projects, school assignments, or just daily activities, it lets you keep track of everything in one place. The app allows you to add tasks, set deadlines, and organize them by priority.
### b. Key Features & Function Manual

   1. Task Creation
  Function: Add new tasks easily to your to-do list.
  How to Use:
  Enter a task title (e.g., "Finish homework").
  Tap the "Add Task" button.
    2. Task Organization
  Function: Categorize your tasks based on project or priority.
  How to Use:
  While adding or editing a task, select a category (e.g., "Work," "Personal").
    3. Task Editing
  Function: Modify existing tasks.
  How to Use:
  Tap on a task you want to edit.
  Make any necessary changes to the title, category or due date.
### c. Unique Features (What’s special about this app?)


  
### d. Technology Stack and Implementation Methods
  1. Frontend developement
The frontend of the ToDo app is responsible for the user interface and how users interact with the app.
Languages and Frameworks:
HTML5, CSS3: Basic structure and styling for the web version of the app.
JavaScript (ES6+): For dynamic behavior and interactivity on the frontend.
React.js: Popular JavaScript frameworks to create a responsive, component-based UI.
Tailwind CSS,shadcn : For UI components, layout, and responsive design, making development faster and more efficient.
Implementation Method:
Component-Based Development: Divide the app into smaller, reusable components like TaskList, TaskCard, TaskInput, etc.
State Management: Use React’s useState, Context API to manage the state of the tasks.
Responsive Design: Ensure that the app adapts well across various screen sizes, especially for mobile and desktop views.
  2. Backend Development
    
The backend handles all the data storage, business logic, and API interactions for the app.
Languages and Frameworks:
Node.js: A JavaScript runtime used for server-side logic.
Express.js: A lightweight framework for building RESTful APIs on top of Node.js.
Database:
MongoDB: A NoSQL database for storing tasks, categories, and user data. It works well with JavaScript-based frameworks like Node.js.
Implementation Method:
RESTful API: Create a REST API that communicates between the frontend and backend, allowing the frontend to fetch, update, and delete tasks.
CRUD Operations: Implement Create, Read, Update, and Delete operations for task management.


### e. Service Architecture & Database structure (when used)
  Frontend (Client):
React + shadcn/ui for UI
Calls backend APIs via Axios
  Backend (API Layer):
Node.js (Express)
REST API 
  Database:
MongoDB (NoSQL, flexible for tasks with subtasks, tags, etc.)
  Database Structure:
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "complete", "late"],
      default: "active",
    },
    completeAt: {
      type: Date,
    },
    category: {
      type: String,
      enum: ["study", "exercise", "work", "personal", "shopping", "other"], 
      required: true,
    },
  },
  {
    timestamps: true,
## 🧠 Reflection

### a. If you had more time, what would you expand?
  fix some bug are still working
  Deploy more unique feature like:
  Smart Task Suggestions
  Gamification Mode
  AI-Powered Task Breakdown
  
### b. If you integrate AI APIs more for your app, what would you do?
i want AI can create Smart Task(Natural Language Processing)

like User types/speaks casually: “Remind me to call mom tomorrow at 7”.

AI (e.g., OpenAI, Google NLP) parses it into structured data:
  {
  "title": "Call mom",
  "dueDate": "2025-09-16T19:00:00Z",
  "category": "personal"
}

## ✅ Checklist

- [ ] Code runs without errors
- [/ ] All required features implemented (add/edit/delete/complete tasks)
- [ ] All ✍️ sections are filled
