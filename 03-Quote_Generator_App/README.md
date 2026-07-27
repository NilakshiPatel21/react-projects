# ✨ Quote Generator App

A modern React application that fetches random inspirational quotes and lets users save their favorite quotes using the browser's Local Storage.

## 📸 Preview
![a screenshot of  application](image.png)

---

## 🚀 Features

- 🎲 Fetch a random quote from an API
- ❤️ Add or remove quotes from favorites
- 💾 Favorites persist using Local Storage
- 🔄 Generate unlimited random quotes
- ⚡ Loading and error handling
- 📱 Responsive and modern UI
- 🎨 Built with Tailwind CSS

---

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Lucide React Icons
- DummyJSON Quotes API

---

## 📂 Project Structure

```
03-Quote_Generator_App/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   └── QuoteGenerator.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

---

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/your-username/quote-generator-app.git
```

Navigate to the project folder

```bash
cd quote-generator-app
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

---

## 🌐 API Used

This project uses the **DummyJSON Quotes API**.

```
https://dummyjson.com/quotes/random
```

Example Response

```json
{
  "id": 1,
  "quote": "The best way to predict the future is to invent it.",
  "author": "Alan Kay"
}
```

---

## 🧠 React Concepts Practiced

- Functional Components
- JSX
- useState
- useEffect
- Conditional Rendering
- Event Handling
- Fetch API
- Local Storage
- Array Methods (`map()`, `filter()`, `some()`)
- Async / Await

---

## 💻 How It Works

1. The application fetches a random quote when it loads.
2. Clicking **New Quote** fetches another random quote.
3. Clicking the ❤️ button adds the quote to Favorites.
4. Clicking ❤️ again removes it from Favorites.
5. Favorite quotes are saved in Local Storage and remain available after refreshing the page.
6. Quotes can also be removed individually using the delete button.

---

## 📷 Screenshots

### Home Screen

![Home Screen](image-1.png)

### Favorites

![Favorites page](image-2.png)

---

## 🎯 Future Improvements

- 🔍 Search favorite quotes
- 📋 Copy quote to clipboard
- 🐦 Share quote on Twitter/X
- 🌙 Dark/Light mode
- 🏷️ Filter quotes by author
- 📤 Export favorite quotes
- ❤️ Favorite animations

---

