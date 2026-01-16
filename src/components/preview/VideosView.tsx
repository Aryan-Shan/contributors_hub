import { Clock, Sparkles } from 'lucide-react'

export default function VideosView() {
    return (
        <div className="flex items-center justify-center h-full">
            <div className="bg-[#1f1f1f] rounded-lg p-12 max-w-lg text-center">
                <div className="w-20 h-20 rounded-full bg-blue-900/30 flex items-center justify-center mx-auto mb-6 relative">
                    <Clock className="w-10 h-10 text-blue-400" />
                    <Sparkles className="w-5 h-5 text-yellow-400 absolute -top-1 -right-1" />
                </div>
                <p className="text-sm text-gray-500 mb-2">Coming Soon</p>
                <h3 className="text-2xl font-semibold mb-4">Feature in Development</h3>
                <p className="text-gray-400 mb-6">
                    We're working hard to bring you something amazing. This feature will be available in a future update.
                </p>
                <p className="text-sm text-gray-500">
                    Stay tuned for updates and new features that will enhance your PictoPy experience!
                </p>
            </div>
        </div>
    )
}
