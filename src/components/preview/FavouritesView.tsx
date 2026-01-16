import { Heart } from 'lucide-react'

export default function FavouritesView() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-8">Favourite Image Gallery</h1>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-32">
                <div className="w-32 h-32 rounded-full bg-gray-800 flex items-center justify-center mb-6">
                    <Heart className="w-16 h-16 text-gray-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">No Favourite Images Yet</h3>
                <p className="text-gray-400 text-center max-w-md mb-2">
                    Start building your collection by marking images as favourites.
                </p>
                <p className="text-gray-500 text-sm">
                    Click the heart icon on any image to add it here.
                </p>
            </div>
        </div>
    )
}
