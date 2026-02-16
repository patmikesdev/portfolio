//OLD UNIVERSAL CONTEXT, SPLIT UP INTO MULTIPLE PARTS IN UPDATED VERSIONS

import { createContext, useContext, useState } from 'react'
import {useLocation } from 'react-router-dom'
import useThemes from '#Hooks/Theme'
import useModal from '#Hooks/Modal'
import useImg from '#Hooks/ReusableImg'

//imgs
import circuit1 from './imgs/circuit5.png'
import circuit2 from './imgs/circuit6.jpg'
import journey14 from './imgs/journey14.jpg'

const AppContext = createContext(); 

export default function useAppContext() {
    return useContext(AppContext)
}

export function ContextProvider({ children }) {
    const { theme, dimensions} = useThemes()
    const [modalProps, setModalProps] = useModal()
    const location = useLocation();
    //I reuse this image in multiple places, but take different slices of it. Place here so I only have to load it once
    const circuitImg = useImg(circuit1); 
    const circuitImg2 = useImg(circuit2); 
    const aboutAccordionImg = useImg(journey14); 

    const [aboutFadeCompleted, setAboutFadeCompleted] = useState(false) //don't want to reperform fade on subsequent revisits

    return (
        <AppContext.Provider value={{
            theme,
            location,
            dimensions,
            modalProps,
            setModalProps,
            circuitImg,
            circuitImg2,
            aboutAccordionImg,
            aboutFadeCompleted, setAboutFadeCompleted, 
        }}>
            {children}
        </AppContext.Provider>
    )
}