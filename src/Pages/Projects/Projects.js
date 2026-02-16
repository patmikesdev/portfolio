import { Row, Container, Col, Card} from 'react-bootstrap'
import {useMemo,} from 'react'
import VerticalButtonGroup from '#Components/VerticalButtonGroup'
import Divider from '#Components/Divider'
import getData from './useData.js'
import useLayout from '#Context/Layout'
import useModal from '#Context/Modal'
const { Header, Body } = Card; 

export default function Projects(props) {
    const { platform, dimensions } = useLayout();
    const { setModalProps } = useModal();
    const buttonData = useMemo(() => {
        return getData(setModalProps, platform, dimensions);
    }, [platform, dimensions]); 

    return (
        <Container fluid className='h-100'>
            <Row className="h-100">
                <Col xs={{span: 10, offset: 1}} md={{span: 6, offset: 3}} lg={{span: 4, offset: 4}} className="h-100 pt-5 p-lg-5">
                    <Card className="mb-5 pt-3" style={{backgroundColor: 'var(--semiDark)', color: 'var(--light)'}}>
                        {/* <Image src='./assets/projectLogo1.jpg' className="card-img-top p-3 rounded"></Image> */}
                        <Header className="text-center rocky fs-1">Tesseract</Header>
                        <Body className="p-4 py-0 text-center rocky" style={{marginTop: '-1rem'}}>
                            <Divider icon={'cubes'} size={3} ></Divider>
                            <h4>{'Game Application'}</h4>
                            <h4 >{'&'}</h4>
                            <h4>Student Thesis Project</h4>
                            <Divider icons={['user-graduate', 'gamepad']} size={3} split={true}></Divider>
                        </Body>
                    </Card>
                    <div className="">
                        <VerticalButtonGroup data={buttonData} classString='rocky'></VerticalButtonGroup>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}