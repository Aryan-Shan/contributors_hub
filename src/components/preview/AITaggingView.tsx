export default function AITaggingView() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8">AI Tagging</h1>

            {/* Face Collections */}
            <div className="bg-[#1f1f1f] rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold mb-3">Face Collections</h2>
                <p className="text-gray-400 text-sm mb-6">
                    PictoPy has identified these people in your photos. Click on a person to see all their photos.
                </p>

                <div className="flex gap-6">
                    <div className="text-center">
                        <img src="/person1.png" alt="Person 8333" className="w-20 h-20 rounded-full object-cover mb-2 mx-auto" />
                        <p className="text-sm font-medium">Person 8333</p>
                        <p className="text-xs text-gray-500">0 photos</p>
                    </div>
                    <div className="text-center">
                        <img src="/person2.png" alt="Person bc94" className="w-20 h-20 rounded-full object-cover mb-2 mx-auto" />
                        <p className="text-sm font-medium">Person bc94</p>
                        <p className="text-xs text-gray-500">0 photos</p>
                    </div>
                </div>
            </div>

            {/* No AI Tagged Images */}
            <div className="flex flex-col items-center justify-center py-20">
                <div className="w-24 h-24 rounded-full bg-blue-900/30 flex items-center justify-center mb-6">
                    <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">No AI Tagged Images</h3>
                <p className="text-gray-400 text-center max-w-md">
                    Your images haven't been processed by AI yet. Enable AI tagging in settings to automatically detect objects, scenes, and people in your photos.
                </p>
            </div>
        </div>
    )
}
