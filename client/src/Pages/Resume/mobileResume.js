import Accordion from '#Components/Accordion'
import useGeneralContext from '#Context/General'
import { resumeItems } from './sections.js';
import { Container, Row, Col, } from 'react-bootstrap'

//want to put pdf item at end 
const items = [...resumeItems]
items.push(items.shift())

export default function MobileResume() {
    const { circuitImg } = useGeneralContext();

    return (
        <Container className="h-100" fluid id="mobileResume" style={{ padding: '7dvh 4dvh 0dvh 5dvh' }}>
            <Row>
                <Col xs={{ span: 10, offset: 1 }} className="position-relative">
                    <Accordion ReusableImg={circuitImg} w0={0} h0={150} items={items} scale={1.0} maxHeight='78dvh' startingHeight={40} id="resumeAccordion"></Accordion>
                </Col>
            </Row>

        </Container>
    )

}