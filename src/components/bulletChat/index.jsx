import bulletChatCss from './index.module.css'

export default function BulletChat({ name, bulletChat, top, left, duration }) {
    return (
        <div 
            className={ bulletChatCss['bullet-chat-container'] }
            style={ {
                '--top': `${top}%`,
                '--left': `${left}vw`,
                '--duration': `${duration}s`,
                '--delay': `${left * 0.2}s` 
            } }
        >
            { (name ? name : '匿名') + '：' + bulletChat }
        </div>
    )
}