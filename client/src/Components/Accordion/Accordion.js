/*global bootstrap, anime */

import { useLayoutEffect, useRef, useState, useEffect, useMemo } from 'react'
import Item from './Item.js'
import { setCanvasDimensions, drawFixedHeadCanvas, drawFixedFooter, setBGImgOrigin } from './canvasOps.js'
import accordionStyles from './styles.lazy.css'
import { throttle } from 'lodash'

// kept getting unresolvable error when I tried using the react-boostrap <Accordion> with <Toggle>, just hard coded it
//also ran into problem with trying to use position-sticky - scrolling caused jittering and constant redrawing of canvases in mobile emulators, used position-fixed instead with show/hiding

export default function Accordion({ maxHeight, ReusableImg, items, w0, h0, scale, id, offset, startingHeight }) {
    if(!offset) offset = '0dvh'
    const { drawWhenLoaded } = ReusableImg
    //general state
    const accordion = useRef(null);
    const [boundary, setBoundary] = useState(null)
    const openIndex = useRef(-2); //useRef instead of useState to avoid needing to reattach event handlers on every change
    const [cardTopHeight, setCardTopHeight] = useState(52)
    // state for fixed header
    const canvasTop = useRef(null);
    const activeHeader = useRef(null);
    const [headerText, setHeaderText] = useState('');
    const [scrollingTop, setScrollingTop] = useState(false)
    //state for fixed footer
    const canvasBottom = useRef(null);
    const footer = useRef(null);
    const [fixedFooter, setFixedFooter] = useState(false)
    const [bottomGlowFixed, fixBottomGlow] = useState(false)
    //state for onScroll listener
    const [activeCard, setActiveCard] = useState(null);

    // collected props to be passed down to accordion item components
    let props2pass = { openIndex, fixedFooter, ReusableImg, setActiveCard, topCanvasClicked, boundary, cardTopHeight }

    useLayoutEffect(() => {
        //lazily loaded styles
        accordionStyles.use();
        //get initial dimensions, apply to canvases
        setBGImgOrigin(w0, h0, scale);
        let d = accordion.current.getBoundingClientRect();
        setBoundary(d);
        getCardTopHeightValue(d)
        setCanvasDimensions(canvasTop.current, d.width, 96)
        setCanvasDimensions(canvasBottom.current, d.width, 150)

        //listen for bs show/hide events
        accordion.current.addEventListener('show.bs.collapse', onShowEvent);
        accordion.current.addEventListener('shown.bs.collapse', onShownEvent);
        accordion.current.addEventListener('hidden.bs.collapse', onHiddenEvent);
        accordion.current.addEventListener('hide.bs.collapse', onHideEvent);

        return () => {
            //cleanup
            accordionStyles.unuse();
            accordion.current.removeEventListener('show.bs.collapse', onShowEvent);
            accordion.current.removeEventListener('shown.bs.collapse', onShownEvent);
            accordion.current.removeEventListener('hidden.bs.collapse', onHiddenEvent);
            accordion.current.removeEventListener('hide.bs.collapse', onHideEvent);
        }
    }, [])

    const scrollListener = useMemo(() => {
        if (!activeCard) return false;
        let { top, bottom } = activeCard.getBoundingClientRect();
        return throttle((e) => {
            if (top - boundary.top < e.target.scrollTop) {
                setScrollingTop(true)
            }
            else {
                setScrollingTop(false)
            }
            if (bottom - e.target.scrollTop < boundary.bottom) {
                setFixedFooter(false)
            }
            else {
                setFixedFooter(true)
            }
        }, 80)
    }, [activeCard])

    useEffect(() => {
        if (!scrollListener) return; //don't need to listen if collapsed
        accordion.current.addEventListener('scroll', scrollListener);
        return () => {
            scrollListener.cancel() //cancels any delayed callback executions, lodash function
            accordion.current && accordion.current.removeEventListener('scroll', scrollListener); //remove old scrollListener
        }
    }, [scrollListener])

    return (
        <div className="h-100 position-relative d-flex flex-column" /*Needed for getting proper width when accordion set to position absolute */>
            <div className="spacer" style={{height: offset, flexShrink: 1}}></div>
            <div className="topGlow glow rounded" style={{ position: 'relative', marginBottom: '-3.2rem', zIndex: 5, pointerEvents: 'none', flexShrink: 0, width: `${boundary ? boundary.width : 0}px` }}></div>
            <div ref={accordion} className='accordion' id={id}
                style={{
                    maxHeight: maxHeight, overflowY: 'scroll', overflowX: 'hidden', /*setting style in lazy.css wasn't catching this as scrolling parent */
                }}>
                <div id="fixedHeader" className="position-fixed" style={{ display: scrollingTop ? 'block' : 'none', width: `${boundary ? boundary.width : 0}px` }} >
                    <canvas id="accordionTopCanvas" ref={canvasTop} className={`position-relative backdrop`} ></canvas>
                    <div id="resumeHeaderText" className={`position-absolute top-0 w-100 clickable`} onClick={topCanvasClicked}>
                        <div className="d-flex position-relative rocky" style={{ height: '3.2rem' }}>
                            {/* <h5 className="px-3 m-0 mt-2 align-self-center d-flex text-nowrap" >❖  <span className="d-inline-block ms-3">{headerText}</span></h5> */}
                            <h5 className="px-3 m-0 mt-2 align-self-center d-flex text-nowrap" >
                                <div className={`d-inline-flex justify-content-center ${fixedFooter ? 'spin' : ''}`} style={{ width: '1rem', height: '1rem', transformOrigin: 'center center' }} >
                                    <i className={`align-self-center fa fa-${fixedFooter ? 'cog' : 'angle-double-up'}`}></i>
                                </div>
                                <span className="d-inline-block ms-3">{headerText}</span></h5>
                        </div>
                    </div>
                    <div className="glow position-absolute top-0 w-100"></div>
                </div>
                {
                    items.map((item, idx) => {
                        return (
                            <Item {...{ ...item, classString: "", index: idx, key: idx, ...props2pass }} >
                            </Item>
                        )
                    })
                }
                <div className="bottomGlow glow"
                    style={{
                        width: `${boundary ? boundary.width : 0}px`,
                        position: bottomGlowFixed ? 'fixed' : 'absolute',
                        bottom: bottomGlowFixed ? 'unset' : 0,
                        top: bottomGlowFixed ? `calc(${boundary.bottom}px - 3.2rem` : 'unset',
                        zIndex: fixedFooter ? 5 : 2
                    }}>
                </div>
                <div ref={footer} id="fixedFooter" className={`position-fixed justify-content-center backdrop`}
                    style={{
                        display: fixedFooter ? 'flex' : 'none',
                        top: boundary ? `${boundary.bottom - 150}px` : 'auto',
                        width: boundary ? `${boundary.width}px` : 'auto',
                    }}>
                    <div className="d-flex justify-content-center p-4 clickable" style={{ alignSelf: 'center', color: 'var(--spark)' }} onClick={scrollDown}>
                        <i className="fa fa-angle-double-down h1 align-self-center m-0 mt-1"></i>
                    </div>
                    <canvas id="accordionBottomCanvas" ref={canvasBottom} className='position-absolute left-0 top-0 backdrop' ></canvas>
                    <div className="glow position-absolute bottom-0 w-100"></div>
                </div>
            </div>
        </div>
    )

    // EVENT HANDLERS

    function topCanvasClicked(e) {
        let click = new MouseEvent('click', { detail: 0, bubbles: true });
        accordion.current.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        setScrollingTop(false);
        activeHeader.current.dispatchEvent(click);
    }

    function onShowEvent(e) {
        const index = parseInt(e.target.dataset.index)
        if (openIndex.current >= 0 && index !== openIndex.current) {
            //properly sequence closing of old card BEFORE showing new one.
            const target = new bootstrap.Collapse(e.target, { toggle: false })
            e.preventDefault();
            e.stopPropagation();
            topCanvasClicked();
            accordion.current.addEventListener('hidden.bs.collapse', (e) => {
                target.show();
            }, { once: true })
            return;
        }

        activeHeader.current = e.target.previousElementSibling;
        setHeaderText(items[index].header.headText);
        drawWhenLoaded(() => {
            drawFixedHeadCanvas(canvasTop.current, ReusableImg, index);
            drawFixedFooter(canvasBottom.current, ReusableImg, index);
        })
    }

    function onShownEvent(e) {
        const index = parseInt(e.target.dataset.index)
        openIndex.current = index;
        let accordionBounds = accordion.current.getBoundingClientRect()
        setBoundary(accordionBounds);
        // check if card bottom passes accordion bottom before displaying fixed footer. 
        let cardBottom = e.target.parentNode.getBoundingClientRect().bottom;
        if (cardBottom > accordionBounds.bottom) setFixedFooter(true)
        fixBottomGlow(true);
    }

    function onHiddenEvent(e) {
        openIndex.current = -2;
        setBoundary(accordion.current.getBoundingClientRect())
    }

    function onHideEvent(e) {
        setActiveCard(null);
        setFixedFooter(false);
        fixBottomGlow(false);
        activeHeader.current = null;
    }

    function scrollDown(e) {
        let { bottom } = boundary
        let b = activeCard.getBoundingClientRect().bottom;
        //scrolls at most one header from below into view
        let delta = Math.min(b - bottom + 52, 250)
        anime({
            targets: accordion.current,
            scrollTop: {
                value: `+=${delta}`
            },
            easing: 'easeOutQuart'
        })
    }

    function getCardTopHeightValue(d) {
        let h = window.innerHeight;  
        if (d.height / h *100 > startingHeight) {
            let sh = startingHeight * h / 100; 
            let cth = sh / items.length; 
            setCardTopHeight(cth); 
        }

    }

}