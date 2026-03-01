import { Container, Row, Col } from 'react-bootstrap'
import ComingSoon from './ComingSoon'

export default function MobileBlog() {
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
