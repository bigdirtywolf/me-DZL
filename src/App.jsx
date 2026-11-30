import './App.css'
import DzlSummary from './views/dzlSummary'
import HideTopBar from './components/hideTopBar'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'

function App() {
    const currentTheme = useSelector(state => state.theme.theme)
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', currentTheme)
    }, [currentTheme])

    return (
        <div className='app-container'>
            <HideTopBar />
            <DzlSummary />
        </div>
    )
}

export default App
