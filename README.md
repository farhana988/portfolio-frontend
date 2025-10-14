# 🌐 Portfolio Frontend (Next.js + Tailwind CSS)

This is the **frontend** for the personal portfolio project. It is built using **Next.js**, **TypeScript**, and **Tailwind CSS**, and serves as the public-facing website and owner dashboard UI.

- **Live Link** - https://portfolio-fronend-one.vercel.app

## ![Homepage Preview](https://i.ibb.co.com/g8fzVN1/portfolio.png)

## 📖 Project Overview

This frontend application is the public and administrative interface of a full-stack personal portfolio website, built using Next.js, TypeScript, and Tailwind CSS. It is designed to serve both as a platform to professionally showcase the portfolio owner's personal brand and as a content management tool for blogs and projects.

The public-facing part of the site allows visitors to view an "About Me" section with personal details, a dynamic list of blog posts, and a portfolio of projects, all styled responsively and optimized for performance. These pages use a combination of Static Site Generation (SSG) and Incremental Static Regeneration (ISR) to ensure fast load times and up-to-date content without requiring full redeployment.

The private admin dashboard, accessible only to the authenticated portfolio owner, provides a secure environment to manage blog posts and projects through a clean and responsive interface. Authentication is handled using JWT tokens, and interactions with the backend are secured and provide real-time feedback using toast notifications.

Overall, the frontend delivers a seamless user experience that balances performance, maintainability, and modern design, while integrating tightly with a custom Express.js backend API.

---

## 📌 Features

### ✅ Public Pages

- **Home Page**: Intro section with links to blog, projects, and contact.
- **About Me**: Static personal info rendered with **SSG** (Static Site Generation).
- **Projects Showcase**: Dynamic projects loaded via **ISR** (Incremental Static Regeneration).
- **Blogs**:
  - Blog listing page using ISR.
  - Individual blog pages using `getStaticPaths` + ISR.

### 🔒 Private Pages (Owner Only)

- **Login Page**: JWT-based authentication.
- **Dashboard**:
  - Blog management (Create, Edit, Delete).
  - Project management.
  - Protected routes.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Notifications**: react-hot-toast
- **Auth**: JWT-based (stored in HTTP-only cookies)

---

## 🧪 Development & Running Locally

### Clone the Repository

```bash
https://github.com/farhana988/portfolio-frontend.git
cd portfolio-frontend
```

### Install Dependencies

```bash
npm install
```

### Create a .env.local file and add:

```bash
NEXT_PUBLIC_API_URL=your_api_key
```

### Run the Frontend

```bash
npm run dev
```
