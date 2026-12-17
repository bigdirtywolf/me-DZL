import './App.css'
import DzlSummary from './views/dzlSummary'
import HideTopBar from './components/hideTopBar'
import { useSelector } from 'react-redux'
import { useEffect, useRef } from 'react'

function App() {
    const currentTheme = useSelector(state => state.theme.theme)
    const isFirst = useRef(true)

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', currentTheme)

        if (isFirst.current) {
            isFirst.current = false
            return
        }

        const root = document.getElementById('root')
        root.classList.add('theme-transition')

        const timer = setTimeout(() => {
            root.classList.remove('theme-transition')
        }, 800)

        return () => clearTimeout(timer)
    }, [currentTheme])

    return (
        <div className='app-container'>
            <HideTopBar />
            <DzlSummary />
        </div>
    )
}

export default App
