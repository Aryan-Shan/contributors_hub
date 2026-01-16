import MainLayout from '../components/layout/MainLayout'
import { Link } from 'react-router-dom'
import { ArrowRight, Github, Code2, Users, Zap } from 'lucide-react'

export default function Home() {
    return (
        <MainLayout>
            <div className="container mx-auto px-6 py-16">
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        Welcome to PictoPy
                    </h1>
                    <p className="text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                        A privacy-first, offline desktop gallery powered by AI — built with Tauri, React, Rust, and Python
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link
                            to="/getting-started"
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                        >
                            Start Contributing
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                        <Link
                            to="/preview"
                            className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
                        >
                            View UI Preview
                        </Link>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    <FeatureCard
                        icon={<Code2 className="h-8 w-8" />}
                        title="Modern Stack"
                        description="React, TypeScript, Tailwind CSS, Rust, Python FastAPI"
                    />
                    <FeatureCard
                        icon={<Zap className="h-8 w-8" />}
                        title="AI-Powered"
                        description="YOLOv11 object detection, FaceNet clustering, semantic search"
                    />
                    <FeatureCard
                        icon={<Users className="h-8 w-8" />}
                        title="Open Source"
                        description="Perfect for GSoC, Hacktoberfest, and first-time contributors"
                    />
                    <FeatureCard
                        icon={<Github className="h-8 w-8" />}
                        title="Active Community"
                        description="Join our growing community of contributors"
                    />
                </div>

                {/* Tech Stack Overview */}
                <div className="bg-card border border-border rounded-lg p-8">
                    <h2 className="text-3xl font-bold mb-6">Tech Stack</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-3 text-blue-400">Frontend</h3>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>• React + TypeScript</li>
                                <li>• Tailwind CSS + ShadCN UI</li>
                                <li>• Redux Toolkit</li>
                                <li>• Framer Motion</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-3 text-purple-400">Desktop</h3>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>• Tauri (Rust)</li>
                                <li>• Native filesystem access</li>
                                <li>• Cross-platform support</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-3 text-green-400">Backend</h3>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>• Python FastAPI</li>
                                <li>• SQLite database</li>
                                <li>• YOLOv11 + FaceNet</li>
                                <li>• CLIP embeddings</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors">
            <div className="text-primary mb-4">{icon}</div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
        </div>
    )
}
