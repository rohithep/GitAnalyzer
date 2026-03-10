# GitHub Project Analyzer

An AI-powered tool to understand any GitHub repository instantly. Paste a repository URL and get detailed analysis of the project structure, tech stack, and architecture.

Created with ❤️ by [Rohith Ep](https://github.com/rohithep) | Let's connect on [LinkedIn](https://www.linkedin.com/in/rohith-ep)

## Features

- **AI Repository Explanation** - Get intelligent summaries of any codebase
- **Tech Stack Detection** - Automatically identify languages, frameworks, and dependencies
- **Architecture Analysis** - Understand project structure and design patterns
- **Dependency Insights** - Analyze package files and requirements
- **Developer Friendly Reports** - Well-formatted, easy-to-read analysis

## Tech Stack

### Frontend
- React + TypeScript + Vite
- Tailwind CSS for styling
- Framer Motion for animations
- shadcn/ui components
- Lucide React icons

### Backend
- Node.js + Express.js
- Axios for HTTP requests
- GitHub REST API integration
- Ollama AI integration (local LLM)

## Getting Started

### Prerequisites

- Node.js 18+ 
- Ollama installed locally (optional, for AI features)

### ⚠️ Installation (Requirements)

For Node.js projects, **`package.json`** serves as the requirements file. You must install the required dependencies for both the frontend and backend before running the app.

1. Clone the repository:
```bash
git clone https://github.com/rohithep/github-project-analyzer.git
cd github-project-analyzer
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on http://localhost:3001

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```

The frontend will run on http://localhost:5173

3. (Optional) Start Ollama for AI analysis:
```bash
ollama run deepseek-coder
# or
ollama run llama3
```

### Building for Production

```bash
cd frontend
npm run build
```

The built files will be in the `dist/` directory.

## API Endpoints

### POST /analyze

Analyze a GitHub repository.

**Request Body:**
```json
{
  "repoUrl": "https://github.com/user/repo"
}
```

**Response:**
```json
{
  "summary": "Project description...",
  "techStack": ["React", "TypeScript", "Node.js"],
  "architecture": "Architecture explanation...",
  "suggestions": ["Suggestion 1", "Suggestion 2"],
  "folderStructure": "...",
  "repoInfo": {
    "stars": 1000,
    "languages": {"TypeScript": 50000},
    "description": "..."
  }
}
```

### GET /health

Health check endpoint.

## Environment Variables

### Backend

- `PORT` - Server port (default: 3001)
- `GITHUB_TOKEN` - GitHub personal access token (optional, for higher rate limits)
- `OLLAMA_URL` - Ollama API URL (default: http://localhost:11434)
- `OLLAMA_MODEL` - Ollama model to use (default: deepseek-coder)

## Project Structure

```
github-analyzer/
├── frontend/           # React + Vite frontend
│   ├── src/
│   │   ├── components/ # UI components
│   │   ├── sections/   # Page sections
│   │   ├── hooks/      # Custom hooks
│   │   └── App.tsx     # Main app component
│   ├── package.json
│   └── tailwind.config.js
│
└── backend/            # Express.js backend
    ├── src/
    │   ├── routes/     # API routes
    │   ├── controllers/# Request handlers
    │   └── services/   # Business logic
    ├── package.json
    └── server.js
```

## Features in Detail

### 1. Hero Section
- Animated gradient background with floating code snippets
- Glowing input field for repository URL
- Quick action buttons

### 2. Features Section
- 6 feature cards with hover animations
- Icons and descriptions for each feature
- 3D tilt effect on hover

### 3. How It Works
- Step-by-step explanation
- Animated arrows between steps
- Visual icons for each step

### 4. Demo Analyzer
- Interactive input for repository URL
- Example repository buttons
- Real-time analysis feedback

### 5. Results Dashboard
- Collapsible panels for different sections
- Language distribution badges
- Copy to clipboard functionality
- Syntax-highlighted code blocks

## Customization

### Changing the AI Model

Edit `backend/src/services/ollamaService.js`:

```javascript
const DEFAULT_MODEL = 'llama3'; // or your preferred model
```

### Adding New Features

1. Add new sections in `frontend/src/App.tsx`
2. Create corresponding backend endpoints in `backend/src/routes/`
3. Update the analysis prompt in `backend/src/services/ollamaService.js`

## Troubleshooting

### Ollama Not Available

If Ollama is not running, the backend will fall back to mock analysis. To enable AI features:

1. Install Ollama: https://ollama.ai
2. Pull a model: `ollama pull deepseek-coder`
3. Start Ollama: `ollama serve`

### GitHub API Rate Limits

If you hit rate limits, add a GitHub token:

```bash
export GITHUB_TOKEN=your_token_here
```

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Built with [shadcn/ui](https://ui.shadcn.com/) components
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide](https://lucide.dev/)
