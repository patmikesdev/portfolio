/*global anime */

import useGeneralContext from '#Context/General'
import { useLayoutEffect, useRef, useMemo, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Accordion from '#Components/Accordion'
import Spinner from '#Components/Spinner';
import { sections } from './sections.js'

export default function MobileAbout({ fadedIn, setFadedIn }) {
    const { aboutAccordionImg } = useGeneralContext();
    const quote = useRef(null);
    const citation = useRef(null);
    const accordion = useRef(null);
    const shortcut = useRef(false);
    const spinnerOptions = useMemo(() => {
        return {
            lineWidth: 3,
            petals: 7,
            tailLength: 'short',
            radius: 50,
            loopCount: 1,
            persist: true,
            counterSpin: true,
            onClick: () => {
                if (shortcut.current) return; 
                shortcut.current = true;    
                secondFade(); 
            }
        }
    }, [])

    useLayoutEffect(() => {
        if (fadedIn) return;
        anime({
            targets: quote.current,
            height: {
                value: '100%',
                easing: 'easeOutQuart'
            },
            width: {
                value: '100%',
                easing: 'easeOutQuart'
            },
            opacity: {
                value: 1.0,
                easing: 'easeInQuart'
            },
            duration: 3000,
            delay: 1000,
            complete: () => {
                if (shortcut.current) return;
                secondFade()
            }
        })
    }, [])

    useLayoutEffect(() => {
        return () => {
            cancelAnime()
        }
    }, [])

    useEffect(() => {
        const fadeOut = fader(quote.current, 1000, false);
        const fadeIn = fader(quote.current, 1000, true);
        accordion.current.addEventListener('show.bs.collapse', fadeOut)
        accordion.current.addEventListener('hide.bs.collapse', fadeIn)
    }, [])

    return (
        <Container className="px-0 h-100 position-relative" fluid style={{}}>
            <Row className="" style={{ marginLeft: '13vw', marginRight: '7vw', paddingTop: '3dvh' }}>
                <Col className="p-3" >
                    <div ref={quote}
                        style={
                            fadedIn
                                ? { opacity: 1, height: '100%', width: '100%', overflow: 'hidden' }
                                : { opacity: 0.3, height: '0%', width: '0%', overflow: 'hidden' }}
                    >
                        <p className="avenir mb-0" style={{ width: '70vw', fontSize: window.innerHeight < 800 ? "small" : 'initial' }}>"We do not receive wisdom. We must discover it for ourselves after a journey through the wilderness - which no one can take for us, which no one can spare us from - for our wisdom is the vantage point from which we come at last to regard the world." </p>
                    </div>
                </Col>
            </Row>
            <div className="d-flex justify-content-between position-relative" style={{ marginLeft: '13vw', marginRight: '7vw', marginTop: '6dvh', zIndex: fadedIn ? 0 : 2 }}>
                <div>
                    <Spinner options={spinnerOptions}></Spinner>
                </div>
                <div ref={citation} className={`d-flex flex-column align-items-end border-0 pe-4 rocky align-self-center`} style={{ color: 'var(--medium)', opacity: fadedIn ? 1 : 0 }}>
                    <span className="d-inline-block">-Marcel Proust</span>
                    <span className="d-inline-block fst-italic">In Search of Lost Time</span>
                </div>
            </div>
            <div ref={accordion} className={`position-absolute w-100 h-100 top-0`} style={{ padding: '5dvh 10vw 2dvh', zIndex: 1, opacity: fadedIn ? 1 : 0 }}>
                {/* rocks */}
                {/* <Accordion ReusableImg={bookImg} w0={350} h0={250} scale={0.32} items={sections} maxHeight='77vh' offset='42vh'></Accordion> */}
                <Accordion ReusableImg={aboutAccordionImg} w0={0} h0={350} scale={0.5} items={sections} maxHeight='80dvh' offset='45dvh' startingHeight={32}></Accordion>
            </div>
        </Container>
    )

    function fader(targets, duration, reverse) {
        return () => {
            anime({
                targets,
                opacity: reverse ? 1 : 0,
                duration,
                easing: reverse ? 'easeInCubic' : 'easeOutCubic',
                delay: 0
            })
        }
    }

    function secondFade() {
        anime({
            targets: [accordion.current, citation.current],
            opacity: 1,
            duration: 1000,
            easing: 'easeInCubic',
            delay: 0,
            complete: () => setFadedIn(true)
        })
    }

    function cancelAnime() {
        //was getting error when navigating away before complete callback fired
        let r = anime.running;
        for (let a of r) {
            a.pause();
        }
    }

}