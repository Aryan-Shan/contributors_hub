import MainLayout from '../components/layout/MainLayout'
import { Terminal, Download, Play, BookOpen, TestTube, Package } from 'lucide-react'

export default function GettingStarted() {
    return (
        <MainLayout>
            <div className="container mx-auto px-6 py-16 max-w-4xl">
                <h1 className="text-5xl font-bold mb-8">Getting Started</h1>
                <p className="text-xl text-muted-foreground mb-12">
                    Set up your development environment and run PictoPy locally
                </p>

                {/* Prerequisites */}
                <Section title="Prerequisites" icon={<Download className="h-6 w-6" />}>
                    <ul className="space-y-2 text-muted-foreground">
                        <li>• <strong>Node.js</strong> (LTS version recommended)</li>
                        <li>• <strong>Python 3.12+</strong></li>
                        <li>• <strong>Miniconda</strong> (for environment management)</li>
                        <li>• <strong>Git</strong> version control system</li>
                        <li>• <strong>Tauri prerequisites</strong> for your OS (<a href="https://tauri.app/v1/guides/getting-started/prerequisites" className="text-primary hover:underline">installation guide</a>)</li>
                    </ul>
                </Section>

                {/* Fork and Clone */}
                <Section title="1. Fork & Clone" icon={<Terminal className="h-6 w-6" />}>
                    <CodeBlock>
                        {`# 1. Fork the repository on GitHub first
# Visit: https://github.com/AOSSIE-Org/PictoPy

# 2. Clone your forked repository
git clone https://github.com/<your-username>/PictoPy
cd PictoPy

# 3. Add upstream remote
git remote add upstream https://github.com/AOSSIE-Org/PictoPy`}
                    </CodeBlock>
                </Section>

                {/* Automatic Setup */}
                <Section title="2. Automatic Setup (Recommended)" icon={<Play className="h-6 w-6" />}>
                    <p className="text-muted-foreground mb-4">
                        The easiest way to get started. This script will set up all dependencies automatically.
                    </p>
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-2">📹 Video Guides</h3>
                            <ul className="space-y-1 text-sm text-muted-foreground ml-6">
                                <li>• <a href="#" className="text-primary hover:underline">Windows Setup Guide</a></li>
                                <li>• <a href="#" className="text-primary hover:underline">Ubuntu (Debian) Setup Guide</a></li>
                            </ul>
                        </div>
                        <CodeBlock>
                            {`# Run the automatic setup script
npm run setup`}
                        </CodeBlock>
                        <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-4">
                            <p className="text-sm font-semibold">⚠️ Note</p>
                            <p className="text-sm text-muted-foreground">
                                This step can take 10+ minutes depending on your internet connection. If the script seems stuck, press Enter to continue.
                            </p>
                        </div>
                    </div>
                </Section>

                {/* Running Locally */}
                <Section title="3. Running Locally">
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold mb-3 flex items-center gap-2">
                                <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">Terminal 1</span>
                                Backend (Port 52123)
                            </h3>
                            <CodeBlock>
                                {`# Windows
cd .\\backend
.env\\Scripts\\Activate.ps1
fastapi dev --port 52123

# Linux/macOS
cd ./backend
source .env/bin/activate
fastapi dev --port 52123`}
                            </CodeBlock>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 flex items-center gap-2">
                                <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm">Terminal 2</span>
                                Sync Microservice (Port 52124)
                            </h3>
                            <CodeBlock>
                                {`# Windows
cd .\\sync-microservice
.sync-env\\Scripts\\Activate.ps1
fastapi dev --port 52124

# Linux/macOS
cd ./sync-microservice
source .sync-env/bin/activate
fastapi dev --port 52124`}
                            </CodeBlock>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 flex items-center gap-2">
                                <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">Terminal 3</span>
                                Frontend Desktop App
                            </h3>
                            <CodeBlock>
                                {`cd frontend
npm run tauri dev`}
                            </CodeBlock>
                        </div>
                    </div>
                </Section>

                {/* Manual Setup */}
                <Section title="Alternative: Manual Setup" icon={<Package className="h-6 w-6" />}>
                    <Collapsible title="Click to expand manual setup instructions">
                        <div className="space-y-6 mt-4">
                            <div>
                                <h3 className="font-semibold mb-2">Frontend Setup</h3>
                                <CodeBlock>
                                    {`cd frontend
npm install
npm run tauri dev`}
                                </CodeBlock>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">Backend Setup (Miniconda)</h3>
                                <CodeBlock>
                                    {`cd backend

# Create conda environment
conda create -p .env python=3.12

# Activate environment
conda activate ./.env

# Install dependencies
pip install -r requirements.txt

# Run server
fastapi dev --port 52123`}
                                </CodeBlock>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">Sync Microservice Setup</h3>
                                <CodeBlock>
                                    {`cd sync-microservice

# Create conda environment
conda create -p .sync-env python=3.12

# Activate environment
conda activate ./.sync-env

# Install dependencies
pip install -r requirements.txt

# Run server
fastapi dev --port 52124`}
                                </CodeBlock>
                            </div>
                        </div>
                    </Collapsible>
                </Section>

                {/* Docs Setup */}
                <Section title="Documentation Website Setup" icon={<BookOpen className="h-6 w-6" />}>
                    <p className="text-muted-foreground mb-4">
                        PictoPy uses MkDocs with Material theme for documentation.
                    </p>
                    <CodeBlock>
                        {`cd docs

# Create virtual environment
python -m venv .docs-env

# Activate (Windows)
.docs-env\\Scripts\\activate

# Activate (Linux/macOS)
source .docs-env/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start local server
mkdocs serve -f ../mkdocs.yml

# Visit: http://127.0.0.1:8000`}
                    </CodeBlock>
                </Section>

                {/* Testing */}
                <Section title="Testing" icon={<TestTube className="h-6 w-6" />}>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-card border border-border rounded-lg p-4">
                            <h3 className="font-semibold mb-2">Frontend</h3>
                            <CodeBlock>
                                {`cd frontend
npm test`}
                            </CodeBlock>
                        </div>
                        <div className="bg-card border border-border rounded-lg p-4">
                            <h3 className="font-semibold mb-2">Backend</h3>
                            <CodeBlock>
                                {`cd backend
pytest`}
                            </CodeBlock>
                        </div>
                        <div className="bg-card border border-border rounded-lg p-4">
                            <h3 className="font-semibold mb-2">Tauri</h3>
                            <CodeBlock>
                                {`cd frontend/src-tauri
cargo test`}
                            </CodeBlock>
                        </div>
                    </div>
                </Section>

                {/* Pre-commit Setup */}
                <Section title="Pre-commit Setup">
                    <p className="text-muted-foreground mb-4">
                        Install these packages globally before committing:
                    </p>
                    <CodeBlock>
                        {`pip install ruff black mypy pre-commit`}
                    </CodeBlock>
                    <p className="text-sm text-muted-foreground mt-2">
                        Note: These are already included in requirements.txt if you're in a virtual environment.
                    </p>
                </Section>

                {/* Troubleshooting */}
                <Section title="Troubleshooting">
                    <div className="space-y-4">
                        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                            <h3 className="font-semibold mb-2">Port Already in Use</h3>
                            <CodeBlock>
                                {`# Windows
netstat -ano | findstr :52123
taskkill /PID <PID> /F

# Linux/macOS
lsof -ti:52123 | xargs kill -9`}
                            </CodeBlock>
                        </div>
                        <div className="bg-orange-500/10 border border-orange-500/50 rounded-lg p-4">
                            <h3 className="font-semibold mb-2">Missing System Dependencies (Linux)</h3>
                            <CodeBlock>
                                {`# Debian/Ubuntu
sudo apt update
sudo apt install -y libglib2.0-dev libgl1-mesa-glx pkg-config`}
                            </CodeBlock>
                        </div>
                    </div>
                </Section>

                {/* Resources */}
                <Section title="Additional Resources">
                    <div className="grid md:grid-cols-3 gap-4">
                        <a href="https://tauri.app" className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <h3 className="font-semibold mb-1">Tauri Docs</h3>
                            <p className="text-sm text-muted-foreground">Desktop framework</p>
                        </a>
                        <a href="https://react.dev" className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <h3 className="font-semibold mb-1">React Docs</h3>
                            <p className="text-sm text-muted-foreground">Frontend library</p>
                        </a>
                        <a href="https://fastapi.tiangolo.com" className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <h3 className="font-semibold mb-1">FastAPI Docs</h3>
                            <p className="text-sm text-muted-foreground">Backend framework</p>
                        </a>
                    </div>
                </Section>
            </div>
        </MainLayout>
    )
}

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
    return (
        <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
                {icon && <div className="text-primary">{icon}</div>}
                <h2 className="text-3xl font-bold">{title}</h2>
            </div>
            {children}
        </div>
    )
}

function CodeBlock({ children }: { children: string }) {
    return (
        <pre className="bg-black/50 border border-border rounded-lg p-4 overflow-x-auto">
            <code className="text-sm text-green-400">{children}</code>
        </pre>
    )
}

function Collapsible({ title, children }: { title: string; children: React.ReactNode }) {
    const [isOpen, setIsOpen] = React.useState(false)

    return (
        <div className="border border-border rounded-lg">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-3 text-left font-semibold hover:bg-accent transition-colors flex items-center justify-between"
            >
                {title}
                <span className="text-xl">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="px-4 pb-4">{children}</div>}
        </div>
    )
}

import React from 'react'
