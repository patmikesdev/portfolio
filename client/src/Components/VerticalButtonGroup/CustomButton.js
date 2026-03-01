/*global anime */

import { useState, useEffect, useRef, useMemo } from 'react'

export default function CustomButton({ href, header, disabled, onClick }) {
    const { headText: text, icon, icons } = header
    const [hover, setHover] = useState(false);
    const btn = useRef(null)

    const clicker = useMemo(() => {
        //designed to be compatible with ScrollingCards and Scrolling Columns, need to manually scroll
        //custom event dispatched on card, bubbles up to parent where listener registered
        if (onClick) return onClick; 
        if (href && !onClick) {
            return e => {
                let dispatch = new CustomEvent('scrollToMe', { detail: true, bubbles: true }); 
                let node = document.getElementById(href.slice(1)); 
                node && node.dispatchEvent(dispatch)
            }
        }
    }, [])

    useEffect(() => {
        if (!hover) hoverOff()
        else hoverOn()
    }, [hover])

    if (!disabled) {
        return (
            <a ref={btn} href={href} className={`p-1 my-0 d-flex justify-content-between`}
                onClick={clicker}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
            >
                {icons ? <i style={{ width: '2rem' }} className={`text-center fa fa-${icons[0]} align-self-center h3 my-2 ms-2 me-2`}></i> : null}
                <span className="d-inline-block align-self-center mt-1 ms-1">{text}</span>
                <i style={{ width: '2rem' }} className={`text-center fa fa-${icons ? icons[1] : icon} align-self-center h3 my-2 ms-2 me-2`}></i>
            </a>
        )
    }
    else {
        return (
            <a ref={btn} href={href} className={`p-1 my-0 d-flex justify-content-between disabled`}>
                {icons ? <i style={{ width: '2rem' }} className={`text-center fa fa-${icons[0]} align-self-center h3 my-2 ms-2 me-2`}></i> : null}
                <span className="d-inline-block align-self-center mt-1 ms-1">{text}</span>
                <i style={{ width: '2rem' }} className={`text-center fa fa-${icons ? icons[1] : icon} align-self-center h3 my-2 ms-2 me-2`}></i>
            </a>
        )
    }

    function hoverOn() {
        anime({
            targets: btn.current,
            translateX: 5,
            scale: 1.1,
            easing: 'linear',
            duration: 300
        })
    }
    function hoverOff() {
        anime({
            targets: btn.current,
            translateX: 0,
            scale: 1,
            easing: 'linear',
            duration: 300
        })
    }

}