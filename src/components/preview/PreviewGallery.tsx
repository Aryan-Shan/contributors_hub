import { mockImages } from '../../data/mockData'
import { Heart } from 'lucide-react'

export default function PreviewGallery() {
    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold mb-2">Image Gallery</h1>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="bg-blue-600 px-3 py-1 rounded-full">January 2026</span>
                    <span>{mockImages.length} images</span>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {mockImages.map((image) => (
                    <div
                        key={image.id}
                        className="group relative aspect-square bg-gray-900 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
                    >
                        <img
                            src={image.thumbnailPath}
                            alt={`Image ${image.id}`}
                            className="w-full h-full object-cover"
                        />
                        {image.isFavourite && (
                            <div className="absolute top-2 right-2 bg-red-500 p-1.5 rounded-full">
                                <Heart className="h-3 w-3 fill-white text-white" />
                            </div>
                        )}
                        {image.tags && image.tags.length > 0 && (
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="flex flex-wrap gap-1">
                                    {image.tags.slice(0, 2).map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs bg-blue-600 px-2 py-0.5 rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
