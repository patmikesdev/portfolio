import { useReducer, useLayoutEffect, useCallback, useState } from 'react'

//Custom Themes
import mobileTheme from '../Styles/mobileTheme.lazy.css'
import wideTheme from '../Styles/wideTheme.lazy.css'

const themes = {
    mobile: mobileTheme,
    mobileLS: mobileTheme,
    tablet: mobileTheme,
    wide: wideTheme
}

export default function useThemes() {

    const [theme, setTheme] = useReducer(themeReducer, computeTheme());
    const [dimensions, setDimensions] = useState(null);

    //handle resizing, registerling/removing event listener
    const resizer = useCallback((e) => {
        console.log('ThemeResizer triggered')
        let updated = computeTheme();
        if (updated !== theme) setTheme(updated);
        setDimensions(measure())
    }, [theme])

    useLayoutEffect(() => {
        //load initial styles
        themes[theme].use()
        //set initial dimensions
        setDimensions(measure())
    }, [])

    useLayoutEffect(() => {
        window.addEventListener('resize', resizer)
        return () => window.removeEventListener('resize', resizer)
    }, [resizer])

    return { theme, dimensions };
}

function themeReducer(oldThemeName, newThemeName) {
    let oldTheme = themes[oldThemeName]
    let newTheme = themes[newThemeName]
    oldTheme.unuse();
    newTheme.use()
    return newThemeName;
}

function computeTheme() {
    //divided up into 4 possible presentation settings
    let w = Math.floor(window.innerWidth);
    let h = Math.floor(window.innerHeight);
    let ratio = w / h;
    let mobile = w < 600 || h < 600;
    if (mobile) {
        if (ratio < 1) return 'mobile'
        else return 'mobileLS'
    }
    else {
        if (ratio < 1.2) return 'tablet'
        else return 'wide'
    }
}

function measure() {
    let w0 = Math.floor(window.innerWidth)
    let canvas = document.getElementById('bgCanvas');
    // overlay canvas with a new 100 x 100 coordinate system that maps directly to px position values (screen size set in CSS)
    let dimensions = canvas.getBoundingClientRect();
    let h0 = Math.floor(dimensions.height);
    canvas.width = w0;
    canvas.height = h0;
    //also set dimensions of canvas containing bgImages
    let imgCanvas = document.getElementById('bgImg')
    //before I do, clear canvas with prior dimensions? 
    // imgCanvas.getContext('2d').clearRect(0, 0, imgCanvas.width, imgCanvas.height); 
    imgCanvas.width = w0;
    imgCanvas.height = h0;
    let w = []; let h = [];
    for (let i = 0; i <= 100; i++) {
        w.push(w0 / 100 * i)
    }
    for (let i = 0; i <= 100; i++) {
        h.push(h0 / 100 * i)
    }
    return { w0, h0, w, h }
}
