/*global anime */
import { throttle } from 'lodash'
import { useRef, useCallback, useLayoutEffect, useEffect, } from 'react'


export default function ScrollingColumn({ headSize = 52, children }) {
    const wrapper = useRef(null)
    const layer0 = useRef(null)
    const layer1 = useRef(null)
    const layer2 = useRef(null)

    // useLayoutEffect(() => {
    //     anime.set(layer2.current, { scrollTop: headSize })
    // }, [])

    const wheeler = useCallback(e => {
        //both manually setting scrollTop and using scrollBy, even with behavior: smooth were too jerky
        anime({
            targets: [layer0.current, layer1.current, layer2.current],
            scrollTop: {
                value: `+=${e.deltaY}`
            },
            easing: 'easeOutQuart',
        })
    }, [])

    const scroller = useCallback(throttle(e => {
        if (!layer2.current) return //necessary for when navigating to a new page while scroll is still finishing
        for (let card of layer2.current.children) {
            if (card.getAttribute('y0') < layer2.current.scrollTop && card.getAttribute('y1') > layer2.current.scrollTop) {
                card.classList.add('scrolling')
            }
            else {
                card.classList.remove('scrolling')
            }
        }
    }, 100), [])

    //managing outside links, click to scroll to for exmaple, with VerticalButtonGroups
    const scrollToMe = useCallback(e => {
        anime({
            targets: [layer0.current, layer1.current, layer2.current],
            scrollTop: {
                value: e.target.getAttribute('y0')
            },
            easing: 'easeOutQuart',
        })
    }, [])

    useEffect(() => {
        wrapper.current.addEventListener('scrollToMe', scrollToMe); 
        return ()=> wrapper.current && wrapper.current.removeEventListener('scrollToMe', scrollToMe)
    }, [scrollToMe])

    return (
        <div ref={wrapper} className="position-relative h-100" /*needed for taking proper width of col*/>
            <div  className="position-absolute px-3 w-100 h-100" onWheelCapture={wheeler} >
                <div ref={layer0} style={{ opacity: 0, zIndex: 3, overflow: 'hidden' }} className="scrollLayer0 px-3 position-relative h-100 roundedTop" >
                    {children}
                    <div className="spacer0 w-100 position-relative" style={{ height: '100%', }}></div>
                </div>
                <div ref={layer1} style={{ opacity: 1, overflowY: 'hidden', zIndex: 1, height: headSize, paddingBottom: headSize /*needed for scrolling all the way down*/ }}
                    className=" scrollLayer1 position-absolute top-0 px-3" onScroll={scroller} ></div>
                <div ref={layer2} style={{ opacity: 1, height: `calc(100% - ${headSize}px)`, overflowY: 'hidden', bottom: 0, zIndex: 2 }}
                    className="scrollLayer2 position-absolute px-3">
                    {/* layer2 will have a final spacer div inserted by card with last property, used to match up scrolling */}
                </div>
            </div>
        </div>
    )
}