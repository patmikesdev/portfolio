/*global anime */

import { Row, Container, Col } from 'react-bootstrap'
import { useRef, useMemo, useLayoutEffect, useState } from 'react'
import { sections } from './sections.js'
import { ScrollingCard, ScrollingColumn } from '#Components/ScrollingCard'
import Spinner from '#Components/Spinner'
import VerticalButtonGroup from '#Components/VerticalButtonGroup'

export default function WideAbout({ fadedIn, setFadedIn }) {
    const quote = useRef(null);
    const citation = useRef(null);
    const col2 = useRef(null);
    const col3 = useRef(null);
    const shortcut = useRef(false);
    const [width, setWidth] = useState('auto');

    const spinnerOptions = useMemo(() => {
        return {
            lineWidth: 3,
            petals: 7,
            tailLength: 'short',
            radius: 50,
            // loopCount: 1,
            persist: true,
            counterSpin: true,
            // onClick: () => {
            //     if (shortcut.current) return;
            //     shortcut.current = true;
            //     secondFade();
            // }
        }
    }, [])

    useLayoutEffect(() => {
        resizer();
        window.addEventListener('resize', resizer);
        return () => {
            window.removeEventListener('resize', resizer)
            cancelAnime(); 
        }
    }, [])

    useLayoutEffect(() => {
        if (width === 'auto') return;
        if (fadedIn) {
            quote.current.style.width = width;
            quote.current.style.height = 'fit-content';
            return;
        }
        firstFade();
    }, [width])

    return (
        <Container className="px-5" fluid id="wideAbout" style={{ /*marginTop: '8vh',*/ minHeight: '30px'}}>
            <Row className="">
                {/* <Col ref={col2} xs={{ span: 2, }} className="px-3 rocky" style={{ opacity: fadedIn ? 1 : 0, height: '79vh' }}>
                    <VerticalButtonGroup id="vb" data={linkData} style={{ position: 'fixed', marginTop: '12vh' }}>
                    </VerticalButtonGroup>
                </Col> */}
                <Col xs={4} className="pe-5 pt-5 position-relative" style={{ height: '55vh', marginTop: '8vh' }}>
                    <div>
                        <div ref={quote} style={{ opacity: fadedIn ? 1 : 0.3, height: '0', width: '0', overflow: 'hidden', position: 'fixed' }}>
                            <div>
                                <div className="d-flex flex-column avenir mb-3" style={{width: width}}>
                                    <span className="text-center">"We do not receive wisdom.</span>
                                    <span className="text-center">We must discover it for ourselves</span>
                                    <span className="text-center">after a journey through the wilderness </span>
                                    <span className="text-center">which no one can take for us, </span>
                                    <span className="text-center">which no one can spare us from, </span>
                                    <span className="text-center">for our wisdom is the vantage point </span>
                                    <span className="text-center">from which we come at last to regard the world."</span>
                                </div>
                                {/* <p className="avenir" style={{ width: width, textIndent: '30px', textAlign: 'justify' }}>"We do not receive wisdom. We must discover it for ourselves, after a journey through the wilderness - which no one can take for us, which no one can spare us from - for our wisdom is the vantage point from which we come at last to regard the world."
                                </p> */}
                                <div ref={citation} style={{ opacity: fadedIn ? 1 : 0, color: 'var(--secondary)' }}>
                                    <p className="pe-3 text-end rocky mb-1" style={{ width: width }}>-Marcel Proust</p>
                                    <p className="pe-3 text-end rocky fst-italic" style={{ width: width }}>In Search of Lost Time</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <div className="position-absolute w-100" style={{ bottom: '0', height: '100px' }}>
                        <div className="d-flex justify-content-center">
                            <div className="position-fixed">
                                <Spinner options={spinnerOptions}></Spinner>
                            </div>
                        </div>
                    </div> */}
                </Col>
                <Col ref={col2} xs={{ span: 2, }} className="px-3 rocky pt-5" style={{ height: '79vh', marginTop: '8vh' }}>
                    <VerticalButtonGroup id="vb" data={sections} fixed={true}>
                    </VerticalButtonGroup>
                </Col>
                <Col ref={col3} xs={{ span: 6, }} className="rocky position-relative px-4" style={{ }}>
                    <ScrollingColumn>
                        {sections.map((item, idx) => <ScrollingCard {...{ ...item, classString: "mb-5", index: idx, key: idx, last: (idx===sections.length-1)  }} ></ScrollingCard>)}
                    </ScrollingColumn>
                </Col>
            </Row>
        </Container>
    )

    function resizer(e) {
        setWidth(`${quote.current.parentNode.getBoundingClientRect().width}px`);
    }

    function firstFade() {
        let h = quote.current.firstChild.getBoundingClientRect().height
        anime({
            targets: quote.current,
            height: {
                value: h,
                duration: 3000,
                easing: 'easeOutQuart'
            },
            width: {
                value: width,
                duration: 3000,
                easing: 'easeOutQuart'
            },
            opacity: {
                value: 1.0,
                duration: 3000,
                easing: 'easeInQuart'
            },
            delay: 1000,
            complete: () => {
                if (shortcut.current) return;
                secondFade()
                shortcut.current = true;
            }
        });
    }

    function secondFade() {
        anime({
            targets: [citation.current],
            opacity: {
                value: 1.0,
                duration: 2000,
                easing: 'easeInOutQuint'
            },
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