# 🎬 MovieFlix – Movie Listing and Rating Website

## 📌 Project Overview

**MovieFlix** is a modern Netflix-style movie listing website UI built using **HTML, CSS, and JavaScript**.
The website displays a collection of movies with posters, release year, IMDb ratings, and a star-based rating system.

Users can browse movies, search for specific titles, filter by genre, view additional details, and watch trailers.

This project was developed as part of an **Internship Task: Movie Listing and Rating Website UI**.

---

# ✨ Features

### 🎥 Movie Listing

* Displays movies in a **responsive grid layout**
* Each movie card shows:

  * Poster
  * Title
  * Release year
  * IMDb rating
  * Star rating system

### ⭐ Rating System

* Users can rate movies using **5-star ratings**
* Stars highlight dynamically when clicked

### 🔎 Search Function

* Search movies by title
* Fetches real movie data from the **OMDb API**

### 🎭 Genre Filter

* Filter movies by genre:

  * Action
  * Drama
  * Comedy
  * Sci-Fi
  * All movies

### 🎬 Trailer Feature

* "Watch Trailer" button
* Opens the movie trailer search on YouTube

### 📄 Pagination

* Main page contains **Popular Movies**
* "Next Page" button opens **More Movies page**

### 📱 Responsive Design

* Works on:

  * Desktop
  * Tablet
  * Mobile devices

---

# 🛠️ Technologies Used

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| HTML5        | Website structure              |
| CSS3         | Styling and layout             |
| JavaScript   | Interactivity and API handling |
| OMDb API     | Fetch real movie data          |
| Git & GitHub | Version control                |
| GitHub Pages | Website deployment             |

---

# 📂 Project Structure

```
MovieFlix/
│
├── index.html        # Main movie listing page
├── page2.html        # More movies page
├── style.css         # Website styling
├── script.js         # Main JavaScript logic
├── README.md         # Project documentation
```

---

# 🚀 How to Run the Project

1️⃣ Download or clone the repository

```
git clone https://github.com/yourusername/movieflix.git
```

2️⃣ Open the project folder

3️⃣ Open **index.html** in your browser

4️⃣ Make sure you have an **OMDb API key**

Replace this line in `script.js`:

```
const API_KEY = "YOUR_API_KEY";
```

Get your free API key here:

https://www.omdbapi.com/apikey.aspx

---

# 🌐 Live Demo

GitHub Pages Deployment:

```
https://yourusername.github.io/movieflix/
```

---

# 📸 UI Preview

Features include:

* Netflix-style dark theme
* Hover movie cards
* Star rating system
* Trailer buttons
* Movie search
* Genre filtering

---

# ⚡ Challenges Faced

### 1. API Data Handling

Some movies returned incomplete data.
Solution: Added error handling to skip unavailable results.

### 2. Responsive Layout

Ensuring movie cards worked across different screen sizes.
Solution: Used **CSS Grid and Flexbox**.

### 3. Interactive Rating System

Implemented dynamic star rating using JavaScript event listeners.

---

# 📈 Future Improvements

* Trailer modal popup (instead of opening YouTube)
* User login system
* Save favorite movies
* Pagination for large movie lists
* React version of the project

---

# 👨‍💻 Author

Developed by **Deepak**

Internship Project – Movie Listing and Rating Website UI

---

# ⭐ Acknowledgment

Movie data provided by the **OMDb API**.

https://www.omdbapi.com/
