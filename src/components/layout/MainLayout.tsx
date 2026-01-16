import { Link } from 'react-router-dom'
import { Github, BookOpen, Code2, Rocket, Eye } from 'lucide-react'

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <nav className="border-b border-border bg-card">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
                            <img src="/pictopy-icon.svg" alt="PictoPy" className="h-8 w-8" onError={(e) => {
                                e.currentTarget.style.display = 'none'
                            }} />
                            <span>PictoPy Contributors Hub</span>
                        </Link>
                        <div className="flex items-center gap-6">
                            <Link to="/" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Rocket className="h-4 w-4" />
                                Home
                            </Link>
                            <Link to="/architecture" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Code2 className="h-4 w-4" />
                                Architecture
                            </Link>
                            <Link to="/getting-started" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <BookOpen className="h-4 w-4" />
                                Getting Started
                            </Link>
                            <Link to="/contributing" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Github className="h-4 w-4" />
                                Contributing
                            </Link>
                            <Link to="/preview" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Eye className="h-4 w-4" />
                                UI Preview
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
            <main>{children}</main>
        </div>
    )
}
