# TECHNICAL SPECIFICATION

## Personal Developer Portfolio & Web CV

**Project:** Vadim Zubchenko — Developer Portfolio  
**Version:** 1.0  
**Status:** Initial specification  
**Deployment:** GitHub Pages  
**Primary audience:** IT recruiters, hiring managers and engineering teams

---

# 1. Project Vision

Create a professional, multilingual personal portfolio website that presents the developer's experience, technical skills, projects and professional achievements.

The website must serve two purposes:

1. Professional Web CV for recruiters and potential employers.
2. A practical demonstration of frontend engineering skills, modern development practices and AI-assisted development.

The website must communicate the developer's professional value within the first 8 seconds.

## 1.1 Design Concept

Hybrid design combining:

- The professional structure and content organization of https://jerome.codes/resume/
- Modern minimalist UI.
- Clear typography and visual hierarchy.
- Subtle animations and interactive elements.
- Responsive layouts for desktop, tablet and mobile.

Avoid excessive animations, unnecessary visual effects and generic portfolio templates.

## 1.2 Languages

The website must support three languages:

- English (EN) — default language.
- Finnish (FI).
- Russian (RU).

Requirements:

- Language selector available on every page.
- All interface elements must be translated.
- Project descriptions and professional content must have translations.
- Language selection should persist between visits.
- Switching language must not reset the current page.

---

# 2. Target Professional Positioning

Primary headline:

**Frontend Developer | React | Vue | TypeScript | AI-assisted Development**

Professional summary:

Frontend-focused Full Stack Developer experienced in building modern web applications using React, Vue.js and TypeScript, with additional backend experience in Java, Spring Boot and REST APIs.

Interested in modern frontend architecture, AI-assisted software development and building maintainable applications.

Target roles:

- Frontend Developer
- React Developer
- Vue.js Developer
- Full Stack Developer

The website should communicate frontend specialization while retaining the ability to demonstrate backend engineering experience.

---

# 3. Website Structure

Main navigation:

1. Home
2. About
3. Experience
4. Projects / Artifacts
5. How I Build
6. Writing
7. Résumé
8. Contact

## 3.1 Home

The landing page must contain:

- Developer name.
- Professional headline.
- Short professional introduction.
- Primary CTA: View Projects.
- Secondary CTA: Download CV.
- GitHub and LinkedIn links.
- Technology highlights.
- Selected projects.
- Contact information.

The first screen must immediately communicate professional positioning.

## 3.2 About

Present:

- Professional background.
- Education.
- Development philosophy.
- Main technical specialization.
- Professional interests.

Education:
Helsinki Metropolia University of Applied Sciences.

Bachelor of Engineering — Information and Communication Technology.

Graduation: 2022.

## 3.3 Experience

Present professional experience in reverse chronological order.

### Delta / DeltaSoft

Frontend Developer

November 2023 – Present (verify dates before publication).

Key responsibilities:

- React and Vue.js development.
- Construction HRM and recruitment application.
- REST API integration using Axios.
- Vuex state management.
- UI implementation from Figma designs.
- Cypress end-to-end testing.
- Collaboration within a multidisciplinary development team.

Selected achievement:
49.3% reduction in page-load time through API and server-request optimization. Verify measurement methodology before publication.

### FLIXNET BV

Frontend Developer

March 2022 – April 2023.

Key responsibilities:

- React application development.
- Maintenance and refactoring.
- Class components to functional components.
- Backend API integration.
- Webpack and Jenkins.
- CI/CD workflows.

Selected achievements:

- 19.7% improvement in rendering time.
- 7% reduction in UI errors.

All professional claims and metrics must be reviewed before publication.

## 3.4 Projects / Artifacts

Every significant project must have its own Case Study page.

Initial projects:

**Project 1: PC Store Management System**

Technology:

- React
- Java
- Spring Boot
- MySQL

Include:

- Project overview.
- Application architecture.
- Main features.
- Authentication and security.
- Technical challenges.
- GitHub repository link.
- Screenshots.

**Project 2: Easy Inventory Management**

Technology:

- React
- Spring Boot
- MySQL
- REST API
- JWT
- Redux
- Docker
- NGINX

Include:

- Project architecture.
- Database design.
- Authentication.
- CRUD operations.
- Testing and deployment.

**Project 3: Nokia–LeViteZer IoT Project**

Technology:

- ESP32
- ESP-IDF
- Sensors
- Embedded development

Include the purpose, architecture, sensors and results of the project.

Important: Do not invent project functionality, screenshots, repository links or achievements. Use verified information only.

## 3.5 How I Build

Explain the developer's engineering approach:

- Understanding requirements.
- Component-based architecture.
- Reusable components.
- State management.
- REST API integration.
- Debugging and root-cause analysis.
- Git workflows.
- Scrum and Agile.
- Automated testing.
- AI-assisted development.

Include a section explaining how GitHub Copilot and AI agents are used responsibly in development.

## 3.6 Writing

A section for future technical articles and development notes.

Initial state:

- Create the page structure.
- No fabricated articles.
- Allow adding articles later.

## 3.7 Résumé

Provide:

- Web-based CV.
- Downloadable PDF CV.
- Experience.
- Education.
- Technical skills.
- Languages.

The PDF should be available in English initially. Additional language versions can be added later.

## 3.8 Contact

Include:

- Email (to be supplied).
- LinkedIn.
- GitHub.
- Location: Espoo, Finland.

Include a clear contact CTA.

Do not implement a backend contact form in the initial version.

---

# 4. Technical Architecture

## 4.1 Technology Stack

| Technology              | Purpose               |
| ----------------------- | --------------------- |
| React                   | UI development        |
| TypeScript              | Type safety           |
| Vite                    | Development and build |
| React Router            | Navigation            |
| CSS / Tailwind CSS      | Styling               |
| i18next / react-i18next | Multilingual support  |
| Lucide React            | Icons                 |
| Git                     | Version control       |
| GitHub Actions          | CI/CD                 |
| GitHub Pages            | Hosting               |

Use stable compatible package versions.

## 4.2 Project Structure

```text
vadim-portfolio/
│
├── public/
│   ├── images/
│   ├── documents/
│   ├── favicon.ico
│   └── 404.html
│
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Navigation/
│   │   ├── LanguageSwitcher/
│   │   ├── ProjectCard/
│   │   └── ContactLinks/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── About/
│   │   ├── Experience/
│   │   ├── Projects/
│   │   ├── ProjectDetails/
│   │   ├── HowIBuild/
│   │   ├── Writing/
│   │   ├── Resume/
│   │   └── Contact/
│   │
│   ├── data/
│   │   └── portfolio.json
│   │
│   ├── i18n/
│   │   ├── en.json
│   │   ├── fi.json
│   │   └── ru.json
│   │
│   ├── hooks/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

The structure may be adjusted when justified by architectural decisions.

## 4.3 Data Architecture

`portfolio.json` must be the central machine-readable source for professional information.

It should contain:

- Personal profile.
- Professional headline.
- Target roles.
- Skills.
- Experience.
- Education.
- Projects.
- Achievements.
- Social links.

Separate translated content into language-specific files or structured language fields.

Use TypeScript interfaces to validate the data structure.

Do not duplicate professional facts across multiple components.

---

# 5. Design Requirements

Visual direction:

- Professional and clean.
- Modern typography.
- Consistent spacing.
- Strong visual hierarchy.
- Restrained use of color.
- Subtle transitions.
- Consistent component design.

The design must work on:

- Desktop.
- Tablet.
- Mobile.

Use a consistent design system with:

- Color variables.
- Typography scale.
- Spacing scale.
- Button styles.
- Card styles.
- Responsive breakpoints.

Do not use excessive gradients, animations or decorative elements.

---

# 6. SEO, Accessibility and Performance

Requirements:

- Semantic HTML.
- Correct heading hierarchy.
- Descriptive page titles.
- Meta descriptions.
- Open Graph metadata.
- Descriptive image alt text.
- Keyboard navigation.
- Visible focus states.
- Sufficient color contrast.
- Responsive images.
- Lazy loading where appropriate.
- Optimized production bundle.

Portfolio content must be real HTML text, not text embedded in images or PDF files.

Ensure that important content is accessible to search engines and automated recruitment tools.

---

# 7. GitHub and Deployment

Hosting: GitHub Pages.

Initial public address:

`https://USERNAME.github.io/`

Requirements:

1. Create a GitHub repository.
2. Configure Git locally.
3. Use a development branch and main branch.
4. Commit changes in logical increments.
5. Configure GitHub Actions.
6. Build the production version using Vite.
7. Deploy automatically after approved changes are merged into main.
8. Enable HTTPS.
9. Verify all routes, images, documents and links.

The application must be compatible with GitHub Pages static hosting.

Pay particular attention to:

- Vite base path.
- React Router configuration.
- Direct access to project pages.
- Browser refresh behavior.
- Relative asset paths.

No backend server or database is required for the initial version.

---

# 8. AI Development Workflow

GitHub Copilot Agent will assist with implementation.

Development principles:

1. Analyze before modifying.
2. Prepare a plan before implementing large changes.
3. Work in small, independently testable tasks.
4. Avoid unnecessary dependencies.
5. Explain significant architectural decisions.
6. Do not overwrite existing work without checking it.
7. Run tests and production builds.
8. Review changes before committing.
9. Never invent professional information.
10. Request clarification when information is missing.

The developer remains responsible for reviewing and approving generated code.

---

# 9. Development Roadmap

## Phase 1 — Project Initialization

- Create GitHub repository.
- Initialize React + TypeScript + Vite.
- Configure project structure.
- Configure ESLint and formatting.
- Create README.
- Verify local development environment.

Deliverable: Running project skeleton.

## Phase 2 — Design System

- Establish color palette.
- Select typography.
- Define layout and spacing.
- Create reusable UI components.
- Implement responsive navigation.
- Create the initial Home page.

Deliverable: Responsive visual foundation.

## Phase 3 — Main Website

Implement:

- Home.
- About.
- Experience.
- Projects.
- Project Case Studies.
- How I Build.
- Writing.
- Résumé.
- Contact.

Deliverable: Complete English version.

## Phase 4 — Multilingual Support

- Configure i18next.
- Add English translations.
- Add Finnish translations.
- Add Russian translations.
- Implement language selector.
- Test language persistence.
- Check translated layouts.

Deliverable: Fully multilingual website.

## Phase 5 — Portfolio Data

- Create portfolio.json.
- Define TypeScript interfaces.
- Connect components to structured data.
- Verify consistency of professional information.

Deliverable: Data-driven portfolio.

## Phase 6 — Quality Assurance

- Test desktop and mobile layouts.
- Check accessibility.
- Test navigation.
- Test language switching.
- Check SEO metadata.
- Optimize performance.
- Verify all links and documents.

Deliverable: Production-ready website.

## Phase 7 — Deployment

- Configure GitHub Actions.
- Configure GitHub Pages.
- Deploy from main.
- Verify HTTPS.
- Test the public website.

Deliverable: Public Web CV.

## Phase 8 — Future Improvements

Not part of the initial MVP:

- Custom domain.
- Automated CV generation from portfolio.json.
- LinkedIn and GitHub synchronization.
- Automated portfolio audit.
- Brag Database.
- AI-powered portfolio review.
- Technical blog.

---

# 10. Acceptance Criteria

The initial project is considered complete when:

- [ ] Website is publicly available on GitHub Pages.
- [ ] Three languages work correctly.
- [ ] Navigation works on desktop and mobile.
- [ ] All main pages are implemented.
- [ ] Projects have individual Case Study pages.
- [ ] Professional information is stored in structured data.
- [ ] CV can be downloaded.
- [ ] Contact links work.
- [ ] No broken images or links.
- [ ] No critical console errors.
- [ ] Production build succeeds.
- [ ] GitHub Actions deployment succeeds.
- [ ] Main content is accessible as text.
- [ ] Basic accessibility and SEO requirements are satisfied.

---

# 11. Instructions for GitHub Copilot

Before starting implementation:

1. Read this specification completely.
2. Analyze the existing repository.
3. Identify missing information and technical risks.
4. Propose a detailed implementation plan.
5. Suggest any necessary changes to the architecture.
6. Do not implement the entire website in one operation.
7. Start with Phase 1 only.
8. Wait for developer approval before proceeding to the next phase.

**Priority:** Maintainable architecture, accurate professional content, excellent UX, responsive design and clean TypeScript code.

**Final objective:** A professional multilingual developer portfolio that demonstrates both engineering experience and the ability to use modern AI-assisted development workflows.
