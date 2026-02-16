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

    //RAF-batched wheel handler: accumulates deltas and applies once per frame
    //replaces anime.js for wheel scrolling to avoid animation stacking conflicts
    const pendingDelta = useRef(0)
    const frameId = useRef(null)

    const wheeler = useCallback(e => {
        //prevent wheel event from also scrolling the parent mainBox container
        e.preventDefault()
        pendingDelta.current += e.deltaY
        if (!frameId.current) {
            frameId.current = requestAnimationFrame(() => {
                frameId.current = null
                const delta = pendingDelta.current
                pendingDelta.current = 0
                const layers = [layer0.current, layer1.current, layer2.current]
                for (const l of layers) {
                    if (l) l.scrollTop += delta
                }
            })
        }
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

    //attach wheel listener directly to DOM with passive:false to guarantee preventDefault works
    const wheelContainer = useRef(null)
    useEffect(() => {
        const el = wheelContainer.current
        el.addEventListener('wheel', wheeler, { passive: false })
        return () => el.removeEventListener('wheel', wheeler)
    }, [wheeler])

    useEffect(() => {
        wrapper.current.addEventListener('scrollToMe', scrollToMe);
        return ()=> wrapper.current && wrapper.current.removeEventListener('scrollToMe', scrollToMe)
    }, [scrollToMe])

    return (
        <div ref={wrapper} className="position-relative h-100" /*needed for taking proper width of col*/>
            <div ref={wheelContainer} className="position-absolute px-3 w-100 h-100" >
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