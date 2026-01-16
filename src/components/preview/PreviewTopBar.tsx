import { Search, Moon, User } from 'lucide-react'

export default function PreviewTopBar() {
    return (
        <div className="h-16 bg-[#1a1a1a] border-b border-gray-800 flex items-center justify-between px-6">
            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search images..."
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4 ml-6">
                <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                    <Moon className="h-5 w-5 text-gray-400" />
                </button>
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg">
                    <span className="text-sm text-gray-300">Welcome user</span>
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4" />
                    </div>
                </div>
            </div>
        </div>
    )
}
