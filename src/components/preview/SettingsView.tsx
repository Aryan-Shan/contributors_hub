import { Settings as SettingsIcon, FolderOpen } from 'lucide-react'

export default function SettingsView() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8">Settings</h1>

            {/* Folder Management */}
            <div className="bg-[#1f1f1f] rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                    <FolderOpen className="h-6 w-6 text-gray-400" />
                    <div>
                        <h2 className="text-xl font-semibold">Folder Management</h2>
                        <p className="text-sm text-gray-400">Configure your photo library folders and AI settings</p>
                    </div>
                </div>

                {/* Folder Paths */}
                <div className="space-y-3 mt-6">
                    <div className="bg-[#2a2a2a] rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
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
                                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="bg-[#2a2a2a] rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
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
                                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <button className="mt-4 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add folders
                </button>
            </div>

            {/* User Preferences */}
            <div className="bg-[#1f1f1f] rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                    <SettingsIcon className="h-6 w-6 text-gray-400" />
                    <div>
                        <h2 className="text-xl font-semibold">User Preferences</h2>
                        <p className="text-sm text-gray-400">Configure AI model settings and performance options</p>
                    </div>
                </div>

                {/* YOLO Model Size */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <div>
                            <h3 className="text-sm font-medium">YOLO Model Size</h3>
                            <p className="text-xs text-gray-500">Choose the AI model size for object detection (larger models are more accurate but slower)</p>
                        </div>
                        <select className="bg-[#2a2a2a] border border-gray-700 rounded px-3 py-1.5 text-sm">
                            <option>Small</option>
                            <option>Medium</option>
                            <option>Large</option>
                        </select>
                    </div>
                </div>

                {/* GPU Acceleration */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium">GPU Acceleration</h3>
                        <p className="text-xs text-gray-500">Enable GPU acceleration for faster AI processing (requires compatible hardware)</p>
                    </div>
                    <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5" />
                    </div>
                </div>
            </div>
        </div>
    )
}
