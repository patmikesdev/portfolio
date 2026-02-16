import useLayout from '#Context/Layout'
import useGeneralContext from '#Context/General'
import { useLayoutEffect } from 'react'
import aboutStyle from './aboutStyle.lazy.css'
import WideAbout from './wideAbout.js'
import MobileAbout from './mobileAbout.js'

export default function About() {
    const { platform } = useLayout();
    const { aboutFadeCompleted, setAboutFadeCompleted } = useGeneralContext();

    useLayoutEffect(() => {
        aboutStyle.use();
        return () => {
            aboutStyle.unuse()
        }
    }, [])

    if (platform === 'desktop') {
        return <WideAbout fadedIn={aboutFadeCompleted} setFadedIn={setAboutFadeCompleted}></WideAbout>
    }
    else /*if (platform === 'mobile')*/ {
        return <MobileAbout fadedIn={aboutFadeCompleted} setFadedIn={setAboutFadeCompleted}></MobileAbout>
    }
}