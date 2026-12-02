
# Vimaleswar A. — Personal Portfolio

A personal portfolio website showcasing my work, research, projects, technical skills, and experience in Generative AI, Machine Learning, NLP, and Full-Stack Development.

**Live Website:** [https://vimaleswar-portfolio.vercel.app](https://vimaleswar-portfolio.vercel.app)  
**GitHub Repository:** [https://github.com/VimaleswarA/vimaleswar-portfolio](https://github.com/VimaleswarA/vimaleswar-portfolio)

---

## Tech Stack

- **Framework:** Next.js
- **Language:** TypeScript / TSX
- **Styling:** Tailwind CSS and custom CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React and React Icons
- **Version Control:** Git and GitHub
- **Deployment:** Vercel

## Features

- Responsive personal portfolio
- About and professional introduction
- Experience and research sections
- Featured research projects and technical contributions
- Skills and technology stack
- Contact section with email and social links
- Resume and research publication links
- Animations and interactive UI elements

## Project Structure

```text
vimaleswar-portfolio/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── Navbar.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Research.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   └── Contact.tsx
│
├── public/
│   ├── resume.pdf
│   ├── research.pdf
│   ├── AI_research.png
│   └── other images and documents
│
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/VimaleswarA/vimaleswar-portfolio.git
```

### 2. Navigate to the project directory

```bash
cd vimaleswar-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The website automatically updates when you modify the source files.

Press `Ctrl + C` in the terminal to stop the development server.

## Making Changes

The main files to edit are:

| File | Purpose |
|---|---|
| `app/page.tsx` | Main page and component arrangement |
| `app/globals.css` | Global styling |
| `components/Navbar.tsx` | Navigation bar |
| `components/About.tsx` | Introduction section |
| `components/Experience.tsx` | Professional experience |
| `components/Research.tsx` | Research publications |
| `components/Projects.tsx` | Projects and contributions |
| `components/Skills.tsx` | Technical skills |
| `components/Contact.tsx` | Contact information |
| `public/` | Images, PDFs, and other static assets |

## Production Build

Before deploying, test whether the project builds successfully:

```bash
npm run build
```

If the build completes successfully, the project is ready for deployment.

## Version Control — Git and GitHub

The project uses Git for version control and GitHub for storing the source code.

### 1. Check modified files

```bash
git status
```

### 2. Stage all changes

```bash
git add .
```

### 3. Commit changes

```bash
git commit -m "Describe your changes"
```

For example:

```bash
git commit -m "Update projects and skills sections"
```

### 4. Push changes to GitHub

```bash
git push
```

**Using VS Code instead:**

1. Open the Source Control panel.
2. Click the `+` icon next to Changes to stage all files.
3. Enter a commit message.
4. Click Commit.
5. Click Sync Changes or Push to upload the commit to GitHub.

### Important Git Checkpoint

The project has an original checkpoint:

```text
portfolio-v1
```

This tag represents the original portfolio hero design and can be used as a reference for the earlier version.

## Deployment — Vercel

The portfolio is hosted on Vercel.

**Production URL:** [https://vimaleswar-portfolio.vercel.app](https://vimaleswar-portfolio.vercel.app)

### Initial Deployment Setup

Vercel CLI was used to deploy the project directly from the local machine without installing the Vercel GitHub App.

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Log in to Vercel

```bash
vercel login
```

Complete the browser authentication process.

#### 3. Navigate to the project directory

```bash
cd ~/vimaleswar-portfolio
```

#### 4. Deploy the project

```bash
vercel deploy
```

During setup:

- Create a new Vercel project.
- Project name: `vimaleswar-portfolio`.
- Choose not to connect the Git repository for automatic deployments.
- Accept the detected Next.js settings.
- Complete the deployment prompts.

The first deployment was assigned to production.

### Deploying Future Updates

Whenever you make changes to your website, follow these steps.

**Step 1: Build and test**

```bash
npm run build
```

**Step 2: Deploy to production**

```bash
vercel --prod
```

Vercel will build and deploy the latest local version to the existing production website.

Your website URL remains:

[https://vimaleswar-portfolio.vercel.app](https://vimaleswar-portfolio.vercel.app)

### Important: GitHub and Vercel Are Separate

Since automatic Git integration was not enabled:

- Committing and pushing code updates GitHub.
- Running `vercel --prod` updates the live website.
- Pushing to GitHub alone does not deploy the website.
- Deploying through Vercel CLI does not automatically push changes to GitHub.

Therefore, whenever you make changes, use both workflows:

```bash
# Save changes to GitHub
git add .
git commit -m "Update portfolio"
git push

# Deploy changes to Vercel
vercel --prod
```

You can also use VS Code Source Control for the Git operations.

## Useful Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Create production build |
| `npm run start` | Run production build locally |
| `git status` | Check modified files |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit changes |
| `git push` | Push changes to GitHub |
| `git pull` | Pull latest changes from GitHub |
| `vercel login` | Log in to Vercel |
| `vercel deploy` | Create a deployment |
| `vercel --prod` | Deploy to production |

## Troubleshooting

### 1. Build errors

```bash
npm run build
```

Check the terminal output and resolve any TypeScript or compilation errors.

### 2. Development server is already running

Stop the existing server with `Ctrl + C` before starting it again.

### 3. Vercel login issues

```bash
vercel login
```

Complete the browser authentication process.

### 4. Production website not showing recent changes

Run:

```bash
vercel --prod
```

Wait for deployment to complete and refresh the website.

---

## Author

**Vimaleswar A.**

Generative AI & Machine Learning Engineer

- **Portfolio:** [vimaleswar-portfolio.vercel.app](https://vimaleswar-portfolio.vercel.app)
- **GitHub:** [github.com/VimaleswarA](https://github.com/VimaleswarA)
- **LinkedIn:** [linkedin.com/in/vimaleswar24](https://linkedin.com/in/vimaleswar24)
- **Email:** vimaleee2002@gmail.com

---

Built with Next.js, TypeScript, and curiosity.
