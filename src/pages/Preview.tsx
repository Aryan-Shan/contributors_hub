import { useState } from 'react'
import PreviewSidebar from '../components/preview/PreviewSidebar'
import PreviewTopBar from '../components/preview/PreviewTopBar'
import PreviewGallery from '../components/preview/PreviewGallery'
import AITaggingView from '../components/preview/AITaggingView'
import FavouritesView from '../components/preview/FavouritesView'
import VideosView from '../components/preview/VideosView'
import AlbumsView from '../components/preview/AlbumsView'
import SettingsView from '../components/preview/SettingsView'


export default function Preview() {
    const [activeView, setActiveView] = useState('home')

    return (
        <div className="h-screen bg-[#0f0f0f] text-white flex flex-col overflow-hidden">
            <div className="flex flex-1 overflow-hidden">
                <PreviewSidebar activeView={activeView} onViewChange={setActiveView} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <PreviewTopBar />
                    <div className="flex-1 overflow-y-auto">
                        {activeView === 'home' && <PreviewGallery />}
                        {activeView === 'tagging' && <AITaggingView />}
                        {activeView === 'favourites' && <FavouritesView />}
                        {activeView === 'videos' && <VideosView />}
                        {activeView === 'albums' && <AlbumsView />}
                        {activeView === 'settings' && <SettingsView />}
                    </div>
                </div>
            </div>
        </div>
    )
}

