import { Home, Tag, Heart, Image as ImageIcon, FolderOpen, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'

interface SidebarProps {
    activeView: string
    onViewChange: (view: string) => void
}

export default function PreviewSidebar({ activeView, onViewChange }: SidebarProps) {
    const menuItems = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'tagging', label: 'AI Tagging', icon: Tag },
        { id: 'favourites', label: 'Favourites', icon: Heart },
        { id: 'videos', label: 'Videos', icon: ImageIcon },
        { id: 'albums', label: 'Albums', icon: FolderOpen },
        { id: 'settings', label: 'Settings', icon: Settings }
    ]

    return (
        <div className="w-64 bg-[#1a1a1a] border-r border-gray-800 flex flex-col h-full">
            {/* Logo */}
            <div className="p-4 border-b border-gray-800">
                <div className="flex items-center gap-2">
                    <img src="/pictopy-logo.png" alt="PictoPy" className="h-8" />
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
                <div className="space-y-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activeView === item.id
                        return (
                            <button
                                key={item.id}
                                onClick={() => onViewChange(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                    }`}
                            >
                                <Icon className="h-5 w-5" />
                                <span>{item.label}</span>
                            </button>
                        )
                    })}
                </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-gray-800">
                <div className="text-xs text-gray-500">
                    <p>PictoPy v1.1.0</p>
                    <p>© 2025 PictoPy</p>
                </div>
                <Link
                    to="/"
                    className="mt-4 block text-center text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                    ← Back to Main Site
                </Link>
            </div>
        </div>
    )
}
