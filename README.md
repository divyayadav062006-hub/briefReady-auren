# BriefReady – AI-Powered Client Requirement Analysis

BriefReady is an AI-powered client requirement analysis platform designed to help developers, freelancers, and agencies understand client project requests more clearly.

It analyses unstructured client requirements, identifies confirmed and unclear information, highlights missing details, and generates a structured project brief to make project discussions and planning easier.

## 🚀 Key Features

### 1. AI-Powered Requirement Analysis
- Analyses client project descriptions.
- Identifies the project type.
- Calculates a requirement clarity score.
- Extracts important project requirements.
- Separates requirements into Confirmed, Unclear, and Missing categories.

### 2. Requirement Verification
- Displays original client statements as supporting quotes.
- Provides explanations for unclear or missing requirements.
- Supports verified text references and source positions.
- Helps users understand which requirements need further clarification.

### 3. Rule-Based Detection
Identifies important information and potential issues, including:
- Vague or ambiguous terms.
- Budget information.
- Dates and timelines.
- Numerical requirements.

### 4. Structured Project Brief
Automatically generates a structured draft brief based on the analysed request.

### 5. Deliverables Checklist
- Generates a checklist of expected project deliverables.
- Helps users review the project scope.
- Makes it easier to identify important implementation requirements.

### 6. Client Clarification Questions
Generates relevant questions that can be asked to clients to clarify incomplete or ambiguous requirements.

### 7. PDF Report Generation
- Generates downloadable PDF analysis reports.
- Includes the original client request.
- Presents requirement analysis and clarification details.
- Includes the structured brief and deliverables checklist.

### 8. Interactive Workspace
Provides a dedicated workspace where users can submit project requests, view analysis results, and generate reports.

---

## 🛠️ Tech Stack

### Frontend
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

### Backend
- REST API
- AI-powered requirement analysis
- Rule-based detection and fallback processing

### Additional Libraries and Tools
- jsPDF – PDF report generation
- npm – Package management
- Git and GitHub – Version control
- Render – Backend hosting
- Vercel – Frontend deployment platform

---

## 📁 Project Structure

```text
brief-ready-auren/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── workspace/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── LandingPage.tsx
│   │   └── workspace/
│   │       ├── AnalysisLoading.tsx
│   │       ├── AnalysisResults.tsx
│   │       └── WorkspaceClient.tsx
│   │
│   └── lib/
│       ├── landingInteractions.ts
│       ├── landingMarkup.ts
│       └── workspaceData.ts
│
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/divyayadav062006-hub/briefReady-auren.git
```

### 2. Navigate to the Project Directory

```bash
cd briefReady-auren
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add the backend API URL:

```env
NEXT_PUBLIC_API_URL=https://briefready-nwei.onrender.com
```

### 5. Start the Development Server

```bash
npm run dev
```

Open the following address in your browser:

```text
http://localhost:3000
```

---

## 🔗 Backend API Integration

BriefReady communicates with its backend through a REST API.

**Backend Base URL:**

```text
https://briefready-nwei.onrender.com
```

**Health Check Endpoint:**

```http
GET /health
```

**Requirement Analysis Endpoint:**

```http
POST /api/analyze
```

**Request Body:**

```json
{
  "requestText": "Your client project requirements go here."
}
```

The backend processes the submitted request and returns structured analysis data, which the frontend displays in the workspace.

The analysis response includes:

- Original request
- Project type
- Clarity score
- AI processing mode
- Rule flags
- Confirmed requirements
- Unclear requirements
- Missing requirements
- Draft project brief
- Deliverables checklist
- Client clarification questions

---

## 📄 PDF Reports

BriefReady uses jsPDF to generate downloadable project analysis reports.

The reports are designed to provide a structured overview of the client's requirements and help developers review project scope and identify information that needs clarification.

---

## 🌐 Deployment

The project is designed to use separate hosting platforms for its frontend and backend.

- **Frontend:** Vercel
- **Backend:** Render

The frontend communicates with the deployed backend using the configured API URL.

---

## 🎯 Project Objective

The main objective of BriefReady is to reduce misunderstandings between clients and developers by converting unstructured project requests into organised, understandable, and actionable requirements.

It helps developers identify missing information before starting development, improving project planning and communication.

---

## 👩‍💻 Development

BriefReady is developed using Next.js, TypeScript, and an AI-powered backend integration.

The project combines requirement extraction, rule-based detection, structured analysis, and automated PDF reporting in a single workspace.
