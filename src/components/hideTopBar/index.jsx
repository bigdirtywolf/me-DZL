import { useState } from 'react'
import hideTopBarCss from './index.module.css'

export default function HideTopBar() {
    const [isHidden, setIsHidden] = useState(true)

    return (
        <div className={ hideTopBarCss['top-bar-container'] } data-is-hidden={ JSON.stringify(isHidden) } onMouseLeave={ () => setIsHidden(true) }>
            <div className={ hideTopBarCss['top-bar-content'] }>你在找什么0.o</div>
            <div className={ hideTopBarCss['top-bar-trigger'] } onMouseEnter={ () => setIsHidden(false) } ></div>
        </div>
    )
}
