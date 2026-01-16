# PictoPy Contributors Hub

A modern, developer-friendly onboarding website for the PictoPy project, featuring comprehensive documentation and an interactive UI preview of the PictoPy application.

## Overview

The PictoPy Contributors Hub serves as the central resource for developers interested in contributing to PictoPy, an AI-powered image management application. This website provides detailed setup instructions, architecture documentation, contribution guidelines, and a browser-based preview of the PictoPy user interface.

## Features

### Documentation Pages

- **Introduction**: Overview of PictoPy's mission, features, and technology stack
- **Architecture**: Detailed breakdown of the application structure, including frontend (React + Tauri), backend (FastAPI), and sync microservice components
- **Getting Started**: Comprehensive setup guide with prerequisites, installation steps, and troubleshooting tips
- **Contributing**: Guidelines for code contributions, testing requirements, and development workflow

### Interactive UI Preview

The UI Preview section provides a fully interactive mockup of the PictoPy application interface, including:

- **Image Gallery**: Grid-based photo gallery with favorite indicators
- **AI Tagging**: Face recognition collections and AI-powered image categorization
- **Favourites**: Dedicated view for favorited images
- **Videos**: Video management interface (coming soon)
- **Albums**: Folder management with AI tagging controls
- **Settings**: Application preferences and configuration options

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **UI Components**: ShadCN UI
- **Routing**: React Router v6
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Aryan-Shan/contributors_hub.git
cd contributors_hub
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist` directory.

## Project Structure

```
contributors-hub/
├── public/              # Static assets (favicon, images)
├── src/
│   ├── components/      # React components
│   │   ├── preview/     # UI Preview components
│   │   └── ui/          # ShadCN UI components
│   ├── pages/           # Page components
│   │   ├── Home.tsx
│   │   ├── Architecture.tsx
│   │   ├── GettingStarted.tsx
│   │   ├── Contributing.tsx
│   │   └── Preview.tsx
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Code Style

This project follows standard TypeScript and React best practices:

- Functional components with hooks
- TypeScript for type safety
- Tailwind CSS for styling
- Component-based architecture

## Deployment

This project is optimized for deployment on modern hosting platforms:

- **Vercel**: Recommended for automatic deployments
- **Netlify**: Alternative hosting option
- **GitHub Pages**: Static hosting solution
- **Cloudflare Pages**: Edge-optimized hosting

### Deploying to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

## Contributing to This Project

Contributions to improve the Contributors Hub are welcome. Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

## About PictoPy

PictoPy is an AI-powered image management application that helps users organize, search, and manage their photo collections. Key features include:

- Semantic search using AI embeddings
- Face recognition and grouping
- Object and scene detection with YOLOv11
- Cross-platform desktop application (Windows, macOS, Linux)
- Local-first architecture with privacy focus

For more information about PictoPy, visit the main repository: [PictoPy on GitHub](https://github.com/Aryan-Shan/PictoPy)

## License

This project is part of the PictoPy ecosystem. Please refer to the main PictoPy repository for licensing information.

## Acknowledgments

- Built with React and Vite
- UI components from ShadCN UI
- Icons from Lucide React
- Styling with Tailwind CSS

## Contact

For questions or suggestions about the Contributors Hub, please open an issue on GitHub or reach out to the PictoPy development team.

---

**Note**: This is a documentation and preview website. For the actual PictoPy application, please visit the main repository.
