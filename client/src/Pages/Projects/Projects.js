import { Container, Row, Col } from 'react-bootstrap'
import Card from '#Components/Card'
import Spinner from "#Components/Spinner"
import Divider from "#Components/Divider"

const header = {
    headText: "Projects",
    icon: 'tools',
}

function ComingSoon() {
    return (
        <Card header={header} classString="">
            <div className="w-100">
                <div>
                    <Spinner options={{ lineWidth: 3, petals: 9, tailLength: 'short', radius: 50, persist: true, counterSpin: true }} />
                </div>
                <div className="text-center mt-4 rocky">
                    <h3 style={{ color: 'var(--spark)' }}>Coming Soon</h3>
                    <p style={{ color: 'var(--light)' }}>Projects are on their way. Check back later!</p>
                </div>
            </div>
        </Card>
    )
}


export default function Projects() {
    return (
        <Container fluid className="h-100">
            <Row className="h-100 px-2">
                <Col xs={{ span: 10, offset: 1 }} className="py-4">
                    <ComingSoon />
                </Col>
            </Row>
        </Container>
    )
}
