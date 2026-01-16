import { FolderOpen, Trash2, FolderPlus } from 'lucide-react'

export default function AlbumsView() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8">Albums</h1>

            {/* Folder Management Section */}
            <div className="bg-[#1f1f1f] rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                    <FolderOpen className="h-6 w-6 text-gray-400" />
                    <div>
                        <h2 className="text-xl font-semibold">Folder Management</h2>
                        <p className="text-sm text-gray-400">Configure your photo library folders and AI settings</p>
                    </div>
                </div>

                {/* Folder List */}
                <div className="space-y-3 mt-6">
                    <div className="bg-[#2a2a2a] rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FolderOpen className="h-5 w-5 text-blue-400" />
                            <span className="text-sm font-mono">C:\Users\aryan\Desktop\Maa Mobile</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">AI Tagging</span>
                                <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                                    <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5" />
                                </div>
                            </div>
                            <button className="p-1.5 hover:bg-gray-700 rounded">
                                <Trash2 className="h-4 w-4 text-gray-400" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-[#2a2a2a] rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FolderOpen className="h-5 w-5 text-blue-400" />
                            <span className="text-sm font-mono">C:\Users\aryan\Pictures\Screenshots</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">AI Tagging</span>
                                <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                                    <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5" />
                                </div>
                            </div>
                            <button className="p-1.5 hover:bg-gray-700 rounded">
                                <Trash2 className="h-4 w-4 text-gray-400" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Add Folders Button */}
                <button className="mt-4 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <FolderPlus className="h-4 w-4" />
                    Add folders
                </button>
            </div>
        </div>
    )
}
