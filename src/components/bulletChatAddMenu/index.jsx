import bulletChatAddMenuCss from './index.module.css'

export default function BulletChatAddMenu({ x, y }) {
    const menuList = [{
        name: '添加弹幕',
        func: () => {
            console.log('add')
        },
    }, {
        name: '添加弹幕2',
        func: () => {
            console.log('add')
        },
    }]
    return (
        <div className={ bulletChatAddMenuCss['menu-container'] } style={ {
            '--x': `${x}px`,
            '--y': `${y}px`,
        } }>
            {
                menuList.map((item, index) => {
                    return (
                        <div key={ item.name } className={ bulletChatAddMenuCss['menu-item-container'] }>
                            <div className={ bulletChatAddMenuCss['menu-item'] } onClick={ item.func }>{ item.name }</div>
                            {
                                (index !== menuList.length - 1) && <div className={ bulletChatAddMenuCss['menu-divider'] } />
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}
