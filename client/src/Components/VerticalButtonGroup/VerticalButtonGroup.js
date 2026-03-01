import './groupStyles.css'
import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import CustomButton from './CustomButton.js'


export default function VerticalButtonGroup(props) {
    const { children, classString, style, data, id, fixed } = props;
    const group = useRef(null)
    const [width, setWidth] = useState(null)

    useLayoutEffect(() => {
        resizer(); 
    }, [])


    useEffect(() => {
        window.addEventListener('resize', resizer);
        return () => window.removeEventListener('resize', resizer)
    }, [])

    if (fixed) {
        return (
            // extra div necessary for sizing purposes, want this div to take dimensions of parent content area width, ie, not overlap padding, 
            <div id={id} ref={group}>
                <div className={classString} style={{ ...style, position: 'fixed', width }}>
                    <div className="d-flex flex-column verticalGroup rounded">
                        {children}
                        {data.map((el, i) => <CustomButton {...el} key={i}></CustomButton>)}
                    </div>
                </div>
            </div>
        )
    }
    else {
        return ( 
            <div id={id} ref={group}>
                <div className={classString} width={width} style={{ ...style}}>
                    <div className="d-flex flex-column verticalGroup rounded">
                        {children}
                        {data.map((el, i) => <CustomButton {...el} key={i}></CustomButton>)}
                    </div>
                </div>
            </div>
        )
    }

    function resizer(e) {
        setWidth(`${group.current.getBoundingClientRect().width}px`);
    }
}