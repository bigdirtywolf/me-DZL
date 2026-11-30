const initState = {
    theme: 'light',
}

const setTheme = (preState = initState, action) => {
    const { type, data } = action
    switch(type) {
        case 'theme':
            return {
                ...preState,
                theme: data ? 'light' : 'dark',
            }

        default:
            return preState
    }
}

export default setTheme