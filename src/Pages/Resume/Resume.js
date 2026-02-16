import useLayout from '#Context/Layout'
import WideResume from './wideResume.js'
import MobileResume from './mobileResume.js'

export default function Resume() {
    const { platform} = useLayout(); 

    if (platform=== 'desktop') {
        return <WideResume></WideResume>
    }
    else if (platform=== 'mobile') {
        return <MobileResume ></MobileResume>
    } 
}