import { Container, Row, Col,} from 'react-bootstrap'
import { resumeItems } from './sections.js';
import { useMemo, useCallback } from 'react';
import useModal from '#Context/Modal'
import { ScrollingCard, ScrollingColumn } from '#Components/ScrollingCard'
import VerticalButtonGroup from '#Components/VerticalButtonGroup'

const [pdf, competencies, education, projects, experience, history, skills] = resumeItems;

export default function WideResume() {
    const { setModalProps } = useModal();

    const handler = useCallback( e => {
        e.preventDefault();
        setModalProps({
            showing: true,
            bodyType: 'resumePDF',
            size: 'xl',
            dialogClass: 'resumeModal'
        })
    }, [])

    useMemo(() => {
        //allows for modal displaying pdf
        resumeItems[0].onClick = handler;
    }, [])

    return (
        <Container className="pt-0 rocky h-100" fluid id="wideResume">
            <Row className="h-100">
                <Col id="resumeLinks" xs={0} lg={2} >
                    <VerticalButtonGroup data={resumeItems} classString='rounded me-2 mt-5' fixed={true}>
                    </VerticalButtonGroup>
                </Col>
                <Col id="resumeLeft" className="px-3" xs={12} lg={{ span: 6, offset: 0 }} style={{ }}>
                    <ScrollingColumn >
                        <ScrollingCard {...{ ...competencies, classString: "mb-5", index: 0 }} ></ScrollingCard>
                        <ScrollingCard {...{ ...education, classString: "mb-5", index: 1 }} ></ScrollingCard>
                        <ScrollingCard {...{ ...projects, classString: "mb-5", index: 2, last:true }} ></ScrollingCard>
                    </ScrollingColumn>
                </Col>
                <Col id="resumeRight" className="px-3" xs={12} lg={{ span: 4, offset: 0 }} style={{ }}>
                    <ScrollingColumn >
                        <ScrollingCard {...{ ...experience, classString: "mb-5", index: 3 }} ></ScrollingCard>
                        <ScrollingCard {...{ ...history, classString: "mb-5", index: 4 }} ></ScrollingCard>
                        <ScrollingCard {...{ ...skills, classString: "mb-5", index: 5, last:true }} ></ScrollingCard>
                    </ScrollingColumn>
                </Col>
            </Row>
        </Container>
    )

}

