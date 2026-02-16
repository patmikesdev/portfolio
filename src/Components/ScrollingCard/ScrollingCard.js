import { Card } from 'react-bootstrap'
import {createPortal} from 'react-dom'
import { useLayoutEffect, useRef, useEffect, useState, useCallback, useMemo } from 'react';
import useLayout from '#Context/Layout'
import useGeneralContext from '#Context/General'
import Divider from '#Components/Divider'
import { setCanvasDimensions, draw } from './canvasOps.js'
import './styles.css';

const { Header, Footer, Body } = Card;

//re-exports
export {default as ScrollingColumn} from './ScrollingColumn'
export {default as ScrollingCardImg} from './CardImg'

export function ScrollingCard(props) {
    const { platform } = useLayout(); 
    const { circuitImg2 } = useGeneralContext(); 
    const { drawWhenLoaded } = circuitImg2; 
    
    //prop initializing
    let { id, index, header, classString, Element, children, last=null } = props;
    let { icon, headText, size, w0, h0, HeadElement, rulerSize } = header
    if(!size) size= 52
    if(!rulerSize) rulerSize= 48
    if(!last) last = null //sometimes last === false, but need null to be passed to JSX so nothing renders,

    //react state
    const card = useRef(null);
    const headerCanvas1 = useRef(null);
    const headerCanvas2 = useRef(null);
    const [headImg_x0, setHeadImg_x0] = useState(w0)
    const [headImg_y0, setHeadImg_y0] = useState(h0)
    const [boundingRect, setBoundingRect] = useState(null);
    const [scrollStart, setScrollStart] = useState(0) //dummy initial value
    const [scrollStop, setScrollStop] = useState(1000) //dummy initial value
    const layer0 = useRef(null)
    const layer1 = useRef(null)
    const layer2 = useRef(null)

    //code for dealing with layering issue, don't want content hidden beneath headRuler shadow while moused over, 
    const baseHeader = useRef(null)
    const [bodyAboveRuler, setBodyAboveRuler] = useState(false)
    const reachUnderRuler = useCallback(e => {
        let { bottom } = baseHeader.current.getBoundingClientRect()
        let shadowBottom = bottom + rulerSize;
        if (e.clientY < shadowBottom) setBodyAboveRuler(true)
        else setBodyAboveRuler(false)
    }, [])

    //hacky way of triggering updates to portaled cards
    const [update, setUpdate] = useState(0)

    
    const resize = useCallback(() => {
        setBoundingRect(card.current.getBoundingClientRect())
    }, [])
    
    useLayoutEffect(() => {
        layer0.current = card.current.parentNode;
        layer1.current = layer0.current.nextSibling;
        layer2.current = layer1.current.nextSibling; 
    }, [])

    useLayoutEffect(() => {
        //simplest solution was to run this check on every render
        if (!card.current) return; 
        if (!boundingRect || boundingRect.height !== card.current.getBoundingClientRect().height) resize(); 
        else if (boundingRect.width !== card.current.getBoundingClientRect().width) resize();
    })
    

    useLayoutEffect(() => {
        if (!boundingRect) return
        let topBound = layer0.current.getBoundingClientRect().top
        setScrollStart(boundingRect.top - topBound + layer0.current.scrollTop)
        setScrollStop(boundingRect.top + boundingRect.height - topBound + layer0.current.scrollTop - 2.5 * size)
        setCanvasDimensions(headerCanvas1.current, boundingRect.width, size);
        setCanvasDimensions(headerCanvas2.current, boundingRect.width, size);
        //if no w0, h0 given, pick randomly, but needs to be consistent across layers
        if (!(headImg_x0 >= 0) || (!(headImg_y0 >= 0))) {
            let x0 = Math.floor(Math.random() * (circuitImg2.img.width - boundingRect.width))
            let y0 = Math.floor(Math.random() * (circuitImg2.img.height - size))
            setHeadImg_x0(x0)
            setHeadImg_y0(y0) //not waiting for state update to pass these values to draw
            drawWhenLoaded(() => {
                draw(headerCanvas1.current, circuitImg2.img, index, x0, y0);
                draw(headerCanvas2.current, circuitImg2.img, index, x0, y0);
            })
        }
        else {
            drawWhenLoaded(() => {
                draw(headerCanvas1.current, circuitImg2.img, index, headImg_x0, headImg_y0);
                draw(headerCanvas2.current, circuitImg2.img, index, headImg_x0, headImg_y0);
            })
        }
    }, [boundingRect])
    
    useEffect(() => {
        window.addEventListener('resize', resize);  
        return () => window.removeEventListener('resize', resize);  
    }, [])

    return (
        <>
            {boundingRect && createPortal(
                <Card id={id+'head'} y0={scrollStart} y1={scrollStop} headersize={size}
                    className={`customCard0 rounded ${classString || ''} `} style={{height: `${boundingRect.height}px` }}>
                    <Header className="roundedTop p-0 d-flex" style={{ height: size, width: boundingRect.width, marginBottom: size, zIndex: 2, }}>
                        <canvas ref={headerCanvas1} className="position-absolute roundedTop" style={{ zIndex: 1 }}></canvas>
                        {HeadElement
                            ? <HeadElement></HeadElement>
                            : <h5 className="px-3 m-0 mt-1 align-self-center" style={{ zIndex: 2 }}>{icon ? <i className={`fa fa-${icon}`}></i> : '❖ '} <span className="d-inline-block ms-3">{headText}</span></h5>
                        }
                        <div className={`headRuler ruler w-100`} style={{ height: rulerSize}}></div>
                        <div className="headerGlow position-absolute top-0 roundedTop w-100" style={{height: size + 4, zIndex: 3}}></div>
                        <div className="layer1Shadow position-absolute w-100 rounded top-0" style={{height: 2*size, zIndex: 3}}></div>
                    </Header>
                    <Footer className="roundedBottom position-absolute bottom-0 w-100 p-0" style={{ height: size, backgroundColor: 'var(--semiDark)', zIndex: 1, borderTop: 'none',}}>
                        {/* <div className={`ruler w-100 position-absolute top-0`} style={{height: rulerSize}}></div> */}
                    </Footer>
                    <div className="footerGlow position-absolute w-100 roundedBottom bottom-0" style={{height: size, zIndex: 3}}></div>
                </Card>,
                layer1.current
            )}
            {boundingRect && createPortal(
                <>
                    <Card id={id + 'body'} y0={scrollStart} y1={scrollStop}
                        className={`customCard0 ${classString || ''} rounded`} style={{height: `${boundingRect.height}px`, width: boundingRect.width, top: -1 * size}}>
                        <Header className="roundedTop p-0 d-flex" style={{ height: size, width: boundingRect.width, marginBottom: size, zIndex: 2, position: 'relative' }}>
                            <canvas ref={headerCanvas2} className="position-absolute roundedTop" style={{ zIndex: 1 }}></canvas>
                            {HeadElement
                                ? <HeadElement></HeadElement>
                                : <h5 className="px-3 m-0 mt-1 align-self-center" style={{ zIndex: 2 }}>{icon ? <i className={`fa fa-${icon}`}></i> : '❖ '} <span className="d-inline-block ms-3">{headText}</span></h5>
                            }
                            <div className="headerGlow position-absolute top-0 roundedTop w-100" style={{ height: size + 4, zIndex: 3 }}></div>
                        </Header>
                        <div className={`ruler w-100 position-sticky top-0 ${bodyAboveRuler ? '' : 'scrollShadow'}`} style={{height: rulerSize, zIndex: 2, marginTop: -1*size, marginBottom: size - rulerSize, /*outline: '2px solid lime'*/ }}></div>
                        <div className="bodyGlow position-absolute w-100" style={{zIndex: 3, top: size, bottom: size, /*outline: '2px solid thistle'*/ }}></div>
                        <Body className="p-0 position-absolute w-100" style={{ flexGrow: 0, top: size}} >
                            <div className="pt-4 px-md-4 pb-0 position-relative" style={{}} >
                                {Element
                                    ? <Element wide={platform === 'desktop'}></Element>
                                    : children}
                            </div>
                        </Body>
                        <Footer className="roundedBottom position-absolute bottom-0 w-100 p-0" style={{ height: size, backgroundColor: 'var(--semiDark)', zIndex: 1, borderTop: 'none', }}>
                            {/* <div className={`ruler w-100 position-absolute top-0`} style={{height: rulerSize}}></div> */}
                        </Footer>
                        <div className="footerGlow position-absolute w-100 roundedBottom bottom-0" style={{ height: size, zIndex: 3 }}></div>
                    </Card>
                    {last && <div className="spacer2 w-100 position-relative" style={{ height: '100%', top: -1 * size }}>
                        <Divider icon='angle-double-down' size={2} classes="sticky-top top-0 px-4"></Divider>
                    </div> }
                </>,
                layer2.current
            )}
            <Card id={id} ref={card} y0={scrollStart} y1={scrollStop} className={`customCard0 rounded ${classString || ''} `} style={{outline: '2px solid yellow'}}>
                <Header ref={baseHeader} className="roundedTop p-0 d-flex" style={{ height: size, zIndex: 2, marginBottom: size /*necessary for unsticking at proper point */}}>
                    {HeadElement
                        ? <HeadElement></HeadElement>
                        : <h5 className="px-3 m-0 mt-1 align-self-center" style={{ zIndex: 10 }}>{icon ? <i className={`fa fa-${icon}`}></i> : '❖ '} <span className="d-inline-block ms-3">{headText}</span></h5>
                    }
                </Header>
                <Body className="p-0 position-relative" style={{ zIndex: 1, marginTop: -1 * size /*negative margin used to offset header margin bottom*/ }}
                    onMouseMove={reachUnderRuler} onMouseLeave={() => setBodyAboveRuler(false)} /*used for proper layering of displayed headRuler vs. body content */> 
                    <div className="pt-4 px-md-4 pb-0 position-relative">
                        {Element
                            ? <Element wide={platform === 'desktop'}></Element>
                            : children}
                    </div>
                </Body>
                <Footer className="roundedBottom" style={{ height: size, backgroundColor: 'var(--semiDark)', }}></Footer>
            </Card>
        </>
    )
}