import { configureStore } from '@reduxjs/toolkit';
import theme from './themeStore/themeReducer'

const store = configureStore({
    reducer: {
        theme,
    }
});

export default store