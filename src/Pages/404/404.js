import useModal from '#Context/Modal'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'; 

export default function Page404() {
    const { setModalProps } = useModal(); 
    const location = useLocation(); 

    useEffect(() => {
        setModalProps({
            showing: true,
            bodyType: '404',
            customContent: location.pathname, 
            destination: '/'
        })
    }, [])
}