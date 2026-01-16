import MainLayout from '../components/layout/MainLayout'
import { GitBranch, GitCommit, GitPullRequest, CheckCircle2 } from 'lucide-react'

export default function Contributing() {
    return (
        <MainLayout>
            <div className="container mx-auto px-6 py-16 max-w-4xl">
                <h1 className="text-5xl font-bold mb-8">How to Contribute</h1>
                <p className="text-xl text-muted-foreground mb-12">
                    Join our community and help make PictoPy better!
                </p>

                {/* Finding Issues */}
                <Section title="1. Find an Issue" icon={<CheckCircle2 className="h-6 w-6" />}>
                    <p className="text-muted-foreground mb-4">
                        Browse the <a href="https://github.com/AOSSIE-Org/PictoPy/issues" className="text-primary hover:underline">GitHub Issues</a> page and look for:
                    </p>
                    <ul className="space-y-2 text-muted-foreground ml-6">
                        <li>• <code className="bg-green-500/20 text-green-400 px-2 py-1 rounded">good first issue</code> - Perfect for beginners</li>
                        <li>• <code className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded">help wanted</code> - Community contributions welcome</li>
                        <li>• <code className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded">gsoc</code> - Google Summer of Code projects</li>
                    </ul>
                    <div className="mt-4 bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-4">
                        <p className="text-sm font-semibold">⚠️ Important</p>
                        <p className="text-sm text-muted-foreground">
                            Only work on issues that are <strong>labelled and approved by a maintainer</strong>. Comment on the issue to get it assigned to you.
                        </p>
                    </div>
                </Section>

                {/* Branch Naming */}
                <Section title="2. Create a Branch" icon={<GitBranch className="h-6 w-6" />}>
                    <p className="text-muted-foreground mb-4">Use conventional branch naming:</p>
                    <CodeBlock>
                        {`git checkout -b <type>/<short-description>

# Examples:
git checkout -b feat/semantic-search-ui
git checkout -b fix/image-loading-bug
git checkout -b docs/update-readme`}
                    </CodeBlock>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                        <BranchType type="feat/" description="New features" />
                        <BranchType type="fix/" description="Bug fixes" />
                        <BranchType type="docs/" description="Documentation" />
                        <BranchType type="refactor/" description="Code refactoring" />
                    </div>
                </Section>

                {/* Commit Messages */}
                <Section title="3. Commit Your Changes" icon={<GitCommit className="h-6 w-6" />}>
                    <p className="text-muted-foreground mb-4">Follow conventional commits:</p>
                    <CodeBlock>
                        {`git commit -m "type: description"

# Examples:
git commit -m "feat: add semantic search to gallery"
git commit -m "fix: resolve image thumbnail loading issue"
git commit -m "docs: update contribution guidelines"`}
                    </CodeBlock>
                    <div className="mt-4 bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
                        <p className="text-sm font-semibold">💡 Pre-commit Hooks</p>
                        <p className="text-sm text-muted-foreground">
                            PictoPy uses pre-commit hooks for linting. Run <code className="bg-black/50 px-2 py-1 rounded">pre-commit install</code> after cloning.
                        </p>
                    </div>
                </Section>

                {/* Pull Request */}
                <Section title="4. Create a Pull Request" icon={<GitPullRequest className="h-6 w-6" />}>
                    <CodeBlock>
                        {`git push origin <your-branch-name>`}
                    </CodeBlock>
                    <div className="mt-4 space-y-4">
                        <div>
                            <h3 className="font-semibold mb-2">PR Checklist</h3>
                            <ul className="space-y-2 text-muted-foreground ml-6">
                                <li>✅ Code follows project style guidelines</li>
                                <li>✅ All tests pass locally</li>
                                <li>✅ Pre-commit hooks pass</li>
                                <li>✅ PR description clearly explains changes</li>
                                <li>✅ Screenshots included (for UI changes)</li>
                                <li>✅ Linked to the original issue</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                {/* Do's and Don'ts */}
                <Section title="Do's and Don'ts">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-6">
                            <h3 className="font-semibold text-green-400 mb-3">✅ Do</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>• Ask questions if you're stuck</li>
                                <li>• Write clear commit messages</li>
                                <li>• Test your changes thoroughly</li>
                                <li>• Keep PRs focused and small</li>
                                <li>• Be patient with code reviews</li>
                            </ul>
                        </div>
                        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6">
                            <h3 className="font-semibold text-red-400 mb-3">❌ Don't</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>• Work on unassigned issues</li>
                                <li>• Make massive PRs with many changes</li>
                                <li>• Push directly to main branch</li>
                                <li>• Ignore code review feedback</li>
                                <li>• Copy code without attribution</li>
                            </ul>
                        </div>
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

function BranchType({ type, description }: { type: string; description: string }) {
    return (
        <div className="bg-card border border-border rounded-lg p-3">
            <code className="text-primary font-mono">{type}</code>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
    )
}
