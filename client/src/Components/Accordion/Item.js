/*global bootstrap */

import useModal from '#Context/Modal'
import { Card } from 'react-bootstrap'
import { useLayoutEffect, useRef, useEffect, useState} from 'react';
import { setCanvasDimensions, drawCardTop, drawFixedFooter } from './canvasOps.js'


const { Header, Body } = Card;

export default function ScrollingAccordionItem(props) {
    //prop initializing
    let { header, id, modal, Element, classString, index, openIndex, fixedFooter, ReusableImg, setActiveCard, topCanvasClicked, boundary, cardTopHeight } = props;
    let { headText, icon } = header; 
    if (!classString) classString = '';

    //react state
    const { setModalProps } = useModal(); 
    const card = useRef(null);
    const canvasTop = useRef(null)
    const head = useRef(null)
    const body = useRef(null)
    const footer = useRef(null)
    const canvasBottom = useRef(null)
    const bsCollapse = useRef(null) //bootstrap component with methods toggle/show/hide
    const [width, setWidth] = useState(0)
    const { drawWhenLoaded } = ReusableImg;

    useLayoutEffect(() => {
        bsCollapse.current = new bootstrap.Collapse(body.current, {toggle: false})
    }, [])

    useLayoutEffect(() => {
        if (!boundary) return; 
        setWidth(boundary.width); 
    }, [boundary])

    useLayoutEffect(() => {
        if (!width) return; 
        setCanvasDimensions(canvasTop.current, width, cardTopHeight);
        setCanvasDimensions(canvasBottom.current, width, 150);
        drawWhenLoaded(() => {
            drawCardTop(canvasTop.current, ReusableImg, index);
            drawFixedFooter(canvasBottom.current, ReusableImg, index)
        })
    }, [width, cardTopHeight])

    useLayoutEffect(() => {
        if (index === openIndex.current) {
            setActiveCard(card.current)
        }
    }, [openIndex.current])

    return (
        <Card id={id} className={classString + 'customCard1 accordion-item mb-0 border-0'} ref={card} >
            <Header ref={head} 
                onClick={modal ? (e) => {setModalProps({...modal})} : null} //in scenario where I want to include a button that triggers a modal instead of an accordion item
                className={`d-flex position-relative p-0 accordion-header accordion-button collapsed rocky rulerGlow ${openIndex + 1 === index ? 'ruledTop' : ''}`}
                data-bs-toggle={modal? null : 'collapse'} data-bs-target={`#${id}Body`} //if I want button to trigger a modal, don't want it to also collapse
                style={{ width: 'auto', height: `${cardTopHeight}px`, backgroundColor: 'transparent', display: 'block', overflow: 'hidden', borderRadius: 0 }}>
                <canvas ref={canvasTop} className="position-absolute backdrop"></canvas>
                <h5 className={`px-3 m-0 ${index === 0 ? 'mt-2' : 'mt-1'} align-self-center d-flex text-nowrap clickable`}>{icon ? <i className={`fa fa-${icon}`}></i> : '❖ '}<span className="d-inline-block ms-3">{headText}</span></h5>
            </Header>
            <Body ref={body} className="pt-0 px-0 position-relative accordion-collapse collapse" style={{ overflow: 'hidden' }} id={id + 'Body'} data-bs-parent={'#resumeAccordion'} data-index={index}>
                <div className="accordion-body position-relative pb-0">
                    {/* {children} */}
                    <Element></Element>
                </div>
                <div ref={footer} className={`position-relative w-100 justify-content-center rulerGlow`}
                    style={{
                        height: 150,
                        display: 'flex',
                        opacity: fixedFooter ? '0' : '1',
                    }}>
                    <div className="d-flex justify-content-center p-4 clickable" style={{ alignSelf: 'center', color: 'var(--spark)' }} onClick={topCanvasClicked}>
                        <i className="fa fa-compress-alt h1 align-self-center m-0 mt-1" style={{transform: "rotate(-45deg)"}}></i>
                    </div>
                    <canvas ref={canvasBottom} className='position-absolute left-0 top-0 backdrop' ></canvas>
                </div>
            </Body>
        </Card>
    )
}
