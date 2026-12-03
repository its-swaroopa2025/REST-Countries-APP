# 🌍 REST Countries Explorer

A responsive web application that allows users to explore countries around the world using the REST Countries API.

Users can browse countries, search by country name, filter by region, and view detailed information about individual countries.

---

## 🚀 Features

* 🌍 Fetch and display countries using REST Countries API
* 🔍 Search countries by name
* 🌐 Filter countries by region
* 📄 Separate country detail page
* 🔗 Click on border countries to navigate to their details
* 🌙 Dark / Light mode toggle
*   ❌ Displays **"Country not found"** for invalid searches
* 🚫 Shows **"No border countries"** message when applicable
* * 💾 Save theme preference using **localStorage**
* 🏠 Add a **Home icon/button** for easy navigation
* 🖼️ Display **small flag icons beside country names**
* ⚡ Improve performance and loading experience
- **Abkhazia Flag Support:** Added a custom flag image fallback for Abkhazia.
- **Backend Integration:** Uses a Node.js and Express backend to communicate with the REST Countries API.
- **Environment Variables:** Stores the API key in a `.env` file instead of exposing it in frontend JavaScript.
---
## Live site:https://country-explorer-by-swaroopa.netlify.app/
## 🌐 Live Demo

⚠️ The Netlify live site is temporarily unavailable due to usage limits.

👉 You can still explore the project here:
🔗 GitHub Repository: https://github.com/its-swaroopa2025/REST-Countries-APP

---

## 📂 How to Run Locally

1. Clone the repository:
git clone https://github.com/its-swaroopa2025/REST-Countries-APP.git
  
2. Open the folder

3. Open `index.html` in your browser

---

✨ This project will be live again once Netlify resets usage limits.


## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- dotenv

**API**
- REST Countries API (v5)


---
## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd REST-Countries-Project
```

### 3. Install dependencies

```bash
npm install
```

The project uses Express and dotenv.

If dependencies are not already listed in `package.json`, install them using:

```bash
npm install express dotenv
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
API_KEY=YOUR_REST_COUNTRIES_API_KEY
PORT=3000
```

Replace the placeholder with your own REST Countries API key.

**Important:** Never upload your `.env` file or expose your API key on GitHub.

### 5. Start the backend server

```bash
node server.js
```

The server will run at:

```text
http://localhost:3000
```

### 6. Open the application

Visit:

```text
http://localhost:3000
```

---

## 📸 Preview



<img width="1363" height="567" alt="Screenshot from 2026-03-23 15-08-13" src="https://github.com/user-attachments/assets/39e3404b-d32b-4844-bf5f-b745758d6c91" />

<img width="1363" height="567" alt="Screenshot from 2026-03-23 15-08-28" src="https://github.com/user-attachments/assets/b9488be6-9e8b-417b-a956-d58bbcfe7b9c" />
<img width="1363" height="567" alt="Screenshot from 2026-03-23 15-08-59" src="https://github.com/user-attachments/assets/3ad8d4be-c7f2-4899-b974-2f047b05a085" /><img width="1363" height="567" alt="Screenshot from 2026-03-23 15-10-35" src="https://github.com/user-attachments/assets/7f7c8775-b34e-431c-b300-b946ba8bc59d" />
<img width="993" height="536" alt="Screenshot from 2026-03-24 11-25-26" src="https://github.com/user-attachments/assets/78c3b0c9-9e3d-4e8b-b0ff-139a623d2e21" />

<img width="1332" height="548" alt="Screenshot from 2026-03-24 15-32-22" src="https://github.com/user-attachments/assets/55ebd2e4-d634-423c-9d79-e17b141d950c" />

## 🎯 What I Learned

* Working with APIs using `fetch()`
* DOM manipulation and dynamic rendering
* Handling edge cases (no data, errors)
* Implementing dark/light themes
* Improving UI/UX with real-world features
* Grid vs Flex
* - Fetch API and asynchronous JavaScript.
- Promises and async/await.
- DOM manipulation and event handling.
- Searching and filtering data.
- Dynamic rendering of country information.
- Handling API responses and errors.
- Node.js and Express fundamentals.
- Creating backend API routes.
- Using environment variables with dotenv.
- Connecting frontend applications with backend servers.
- Protecting API credentials using `.env` and `.gitignore`.
- Git and GitHub version control.

## 🔐 Backend Architecture

The application uses a Node.js and Express backend to communicate with the REST Countries API.

- The API key is stored in the `.env` file.
- dotenv loads the environment variables.
- Express provides backend API routes.
- The frontend sends requests to the backend.
- The backend authenticates requests to the REST Countries API and returns the responses.

This keeps the API key out of frontend JavaScript.


**Built as a learning project to strengthen my frontend development, API integration, and backend development skills.**

