import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Architecture from './pages/Architecture'
import GettingStarted from './pages/GettingStarted'
import Contributing from './pages/Contributing'
import Preview from './pages/Preview'

function App() {
    return (
        <div className="dark min-h-screen">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/architecture" element={<Architecture />} />
                <Route path="/getting-started" element={<GettingStarted />} />
                <Route path="/contributing" element={<Contributing />} />
                <Route path="/preview" element={<Preview />} />
            </Routes>
        </div>
    )
}

export default App
