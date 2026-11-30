import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { Theme } from '@radix-ui/themes'
import "@radix-ui/themes/styles.css";

import { Provider } from 'react-redux'
import store from './store/index.js'

const root = createRoot(document.getElementById('root'))

root.render(
    <StrictMode>
        <Provider store={ store }>
            <Theme>
                <App />
            </Theme>
        </Provider>
    </StrictMode>,
)
