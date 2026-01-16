import MainLayout from '../components/layout/MainLayout'

export default function Architecture() {
    return (
        <MainLayout>
            <div className="container mx-auto px-6 py-16">
                <h1 className="text-5xl font-bold mb-8">Architecture Overview</h1>
                <p className="text-xl text-muted-foreground mb-12">
                    Understanding how PictoPy works under the hood
                </p>

                {/* Architecture Diagram */}
                <div className="bg-card border border-border rounded-lg p-8 mb-12">
                    <h2 className="text-2xl font-semibold mb-6">System Architecture</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <ArchitectureLayer
                            title="Frontend Layer"
                            color="blue"
                            items={[
                                'React + TypeScript',
                                'Tailwind CSS',
                                'Redux Toolkit',
                                'React Router',
                                'Framer Motion'
                            ]}
                        />
                        <ArchitectureLayer
                            title="Desktop Layer"
                            color="purple"
                            items={[
                                'Tauri Framework',
                                'Rust Backend',
                                'IPC Bridge',
                                'File System Access',
                                'Native APIs'
                            ]}
                        />
                        <ArchitectureLayer
                            title="Backend Services"
                            color="green"
                            items={[
                                'FastAPI Server',
                                'SQLite Database',
                                'YOLOv11 Detection',
                                'FaceNet Clustering',
                                'CLIP Embeddings'
                            ]}
                        />
                    </div>
                </div>

                {/* Data Flow */}
                <div className="bg-card border border-border rounded-lg p-8">
                    <h2 className="text-2xl font-semibold mb-6">Data Flow</h2>
                    <div className="space-y-4">
                        <DataFlowStep
                            number={1}
                            title="User Interaction"
                            description="User interacts with React UI components"
                        />
                        <DataFlowStep
                            number={2}
                            title="Tauri IPC"
                            description="Frontend communicates with Rust backend via IPC"
                        />
                        <DataFlowStep
                            number={3}
                            title="File System"
                            description="Rust accesses local filesystem and sends data to Python backend"
                        />
                        <DataFlowStep
                            number={4}
                            title="AI Processing"
                            description="Python FastAPI processes images with YOLOv11, FaceNet, and CLIP"
                        />
                        <DataFlowStep
                            number={5}
                            title="Database Storage"
                            description="Results stored in SQLite and returned to frontend"
                        />
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}

function ArchitectureLayer({ title, color, items }: { title: string; color: string; items: string[] }) {
    const colorClasses = {
        blue: 'border-blue-500 bg-blue-500/10',
        purple: 'border-purple-500 bg-purple-500/10',
        green: 'border-green-500 bg-green-500/10'
    }

    return (
        <div className={`border-2 rounded-lg p-6 ${colorClasses[color as keyof typeof colorClasses]}`}>
            <h3 className="text-xl font-semibold mb-4">{title}</h3>
            <ul className="space-y-2">
                {items.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground">• {item}</li>
                ))}
            </ul>
        </div>
    )
}

function DataFlowStep({ number, title, description }: { number: number; title: string; description: string }) {
    return (
        <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                {number}
            </div>
            <div>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
        </div>
    )
}
