# 🚀 Radheshyam Verma | Portfolio

A modern, interactive portfolio website built with React, Three.js, and GSAP animations. Features a stunning 3D background, smooth scrolling, and responsive design.

![Portfolio Preview](https://img.shields.io/badge/Portfolio-Live-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Three.js](https://img.shields.io/badge/Three.js-0.168.0-black)
![Vite](https://img.shields.io/badge/Vite-5.4.21-purple)

## ✨ Features

- **3D Interactive Background** - Powered by Three.js and React Three Fiber
- **Smooth Animations** - GSAP-powered animations for a polished experience
- **Smooth Scrolling** - Implemented with Lenis for butter-smooth scrolling
- **Responsive Design** - Fully responsive across all devices
- **Modern UI/UX** - Clean and professional design
- **Custom Cursor** - Interactive custom cursor effects
- **Loading Screen** - Engaging loading animation
- **Portfolio AI Assistant** - Guests can ask about projects and follow links to the relevant source code.

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React, JavaScript, CSS |
| **3D Graphics** | Three.js, React Three Fiber, React Three Drei |
| **Animations** | GSAP, Lenis |
| **Build Tool** | Vite |
| **Icons** | React Icons |

## 📁 Project Structure

```
radheshyam-portfolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── ...
│   ├── context/         # React context providers
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main App component
│   ├── config.js        # Configuration file
│   └── main.jsx         # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Radhe127/radhe-portfolio.git
   ```

2. **Navigate to project directory**
   ```bash
   cd radhe-portfolio
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Portfolio AI assistant

The widget uses the guest chat endpoint in [Agentic RAG Research Assistant](https://github.com/Radhe127/Agentic-RAG-Research-Assistant).
Deploy the Spring Boot version that supports `POST /api/portfolio/chat`, enable
`PORTFOLIO_CHAT_ENABLED`, and set `PORTFOLIO_CHAT_ALLOWED_ORIGINS` to the
exact origin of the portfolio.

Copy `.env.example` to `.env.local` for local development. Set `VITE_PORTFOLIO_CHAT_URL`
to `http://localhost:8080/api/portfolio/chat` for a local Spring Boot backend, or
set the variable in Vercel to the deployed EC2 HTTPS endpoint. Configure Vercel
to run `npm run build` and serve `dist` so the URL is included in the deployment.
The URL is public. Model credentials belong in the Spring Boot deployment.

The widget sends the current question and optionally the previous question for
follow-ups. If the API URL is empty, the widget links directly to the project
repositories. Project content lives in `src/config.js`, and the companion backend
uses `springweb/src/main/resources/portfolio-projects.json` for retrieval. Keep
project IDs aligned when updating either repository.

## 🎨 Customization

All personal information is centralized in `src/config.js`. You can easily customize:

- Personal details (name, title, description)
- Social links (GitHub, LinkedIn, Email)
- Skills and technologies
- Work experience
- Projects showcase

## 📱 Sections

1. **Hero** - Eye-catching introduction with 3D background
2. **Projects** - Project implementation details, code, and demos
3. **About** - Personal introduction and highlights
4. **Skills** - Technical skills and technologies
5. **Experience** - Internship, independent projects, and education
6. **Contact** - Email and social links

## 🌐 Deployment

This portfolio can be deployed on:
- **GitHub Pages**
- **Vercel**
- **Netlify**
- **Any static hosting**

## 📞 Contact

**Radheshyam Verma**

- 📧 Email: radheverma569@outlook.com
- 💼 LinkedIn: [radheshyam-verma](https://www.linkedin.com/in/radheverma/)
- 🐙 GitHub: [Radhe127](https://github.com/Radhe127)
- 📍 Location: India

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ If you found this portfolio helpful, please give it a star!

Made with ❤️ by Radheshyam Verma
