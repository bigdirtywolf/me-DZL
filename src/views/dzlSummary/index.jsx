import { useEffect, useState } from "react"
import { DoubleArrowUpIcon, DoubleArrowDownIcon, SunIcon, MoonIcon } from "@radix-ui/react-icons"
import { Tooltip, Switch } from '@radix-ui/themes';

import store from "../../store";
import { useSelector } from "react-redux";

import dzlSummaryCss from './index.module.css'
import backgroundImage from '../../assets/background.jpg'
import backgroundImage2 from '../../assets/background2.jpg'
import BulletChatsContainer from "../../components/bulletChatsContainer";
import BulletChatAddMenu from "../../components/bulletChatAddMenu";


export default function DzlSummary() {
    const [isTransitioning, setIsTransitioning] = useState(false)

    const [ bulletChats, setBulletChats ] = useState([])

    const [ bulletChatsMenu, setBulletChatsMenu ] = useState({x: 0, y: 0, visiable: false})

    const [scrollY, setScrollY] = useState(0)

    const [backgroundSwitchState, setBackgroundSwitchState] = useState(false)
    const [backgroundImageUrl, setBackgroundImageUrl] = useState(backgroundImage)
    const [holeImageUrl, setHoleImageUrl] = useState(backgroundImage2)

    const isAtTop = Math.max(0, 1 - scrollY / 100) === 0

    const currentTheme = useSelector(state => state.theme.theme)

    useEffect(() => {
        if (!bulletChatsMenu.visiable) return

        const closeMenu = () => {
            setBulletChatsMenu(prev => ({ ...prev, visiable: false }))
        }
        const onKeyDown = (e) => {
            if (e.key === 'Escape') closeMenu()
        }

        window.addEventListener('click', closeMenu)
        window.addEventListener('keydown', onKeyDown)
        return () => {
            window.removeEventListener('click', closeMenu)
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [bulletChatsMenu.visiable])

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY)
        }
        window.addEventListener('scroll', handleScroll);

        (async () => {
            try {
                await setBulletChats([{
                    id: 1,
                    name: 'dzl',
                    bulletChat: 'test',
                }, {
                    id: 2,
                    name: null,
                    bulletChat: 'test2',
                }, {
                    id: 3,
                    name: '123',
                    bulletChat: 'test3',
                }])
            } catch(error) {
                console.log(error)
            }
        }) ();

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const switchBackground = (value) => {
        setBackgroundSwitchState(value)
        setIsTransitioning(true)

        setTimeout(() => {
            if(value) {
                setBackgroundImageUrl(backgroundImage2)
                setHoleImageUrl(backgroundImage)
            } else {
                setBackgroundImageUrl(backgroundImage)
                setHoleImageUrl(backgroundImage2)
            }

            setTimeout(() => {
                setIsTransitioning(false)
            }, 100)
        }, 750)
    }

    return (
        <div className={ dzlSummaryCss['summary-container'] }>
            <div 
                className={ dzlSummaryCss['mask'] } 
                style={ {
                    opacity: isTransitioning ? 1 : 0,
                } } 
            />

            <img src={ backgroundImageUrl } alt="" className={ dzlSummaryCss['background-image'] } />

            <div className={ dzlSummaryCss['buttons'] }>
                <Tooltip content="切换背景">
                    <Switch size='2' color="purple" checked={ backgroundSwitchState } onCheckedChange={ switchBackground } />
                </Tooltip>
                <Tooltip content={ '切换主题至' + (currentTheme === 'light' ? '夜间' : '日间') + '主题' }>
                    {
                        currentTheme === 'light' ? (
                            <MoonIcon color={ 'var(--main-color)' } onClick={ () => store.dispatch({
                                type: 'theme',
                                data: false,
                            }) } />
                        ) : (
                            <SunIcon color={ 'var(--main-color)' } onClick={ () => store.dispatch({
                                type: 'theme',
                                data: true,
                            }) } />
                            
                        )
                    }
                </Tooltip>
            </div>

            <BulletChatsContainer bulletChats={ bulletChats } onRightClick={ (e) => {
                setBulletChatsMenu({
                    x: e.clientX,
                    y: e.clientY,
                    visiable: true,
                })
            } } />

            {
                bulletChatsMenu.visiable && <BulletChatAddMenu x={ bulletChatsMenu.x } y={ bulletChatsMenu.y } ></BulletChatAddMenu>
            }

            <div className={ dzlSummaryCss['content'] }>
                <div className={ dzlSummaryCss['hole'] } aria-hidden="true" style={ {
                    '--background2': `url(${holeImageUrl})`,
                } } />

                {
                    <div className={ dzlSummaryCss['pull-sign'] } style={ {
                        '--top': isAtTop ? '114vh' : '93vh',
                    } } onClick={ () => {
                        window.scrollTo({
                            top: isAtTop ? 0 : window.innerHeight,
                            behavior: 'smooth',
                        })
                    } }>
                        {
                            isAtTop ? (
                                <DoubleArrowUpIcon  width={ 50 } height={ 50 } className={ dzlSummaryCss['pull-icon'] }  style={ {
                                    '--opacity': Math.max(0, scrollY / 100 - 1),
                                    '--transform': `translateX(-50%) translateY(-${Math.min(scrollY, 100)}px)`
                                } } />
                            ) : (
                                <DoubleArrowDownIcon  width={ 50 } height={ 50 } className={ dzlSummaryCss['pull-icon'] }  style={ {
                                    '--opacity': Math.max(0, 1 - scrollY / 100),
                                    '--transform': `translateX(-50%) translateY(${Math.min(scrollY, 100)}px)`
                                } } />
                            )
                        }
                    </div>
                }
            </div>
        </div>
    )
}
