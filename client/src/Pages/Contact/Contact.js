// Original form-based contact page preserved in WideContact.js and MobileContact.js
import { Container, Row, Col } from 'react-bootstrap'
import Card from '#Components/Card'
import useLayout from '#Context/Layout'
import './styles.css'

const header = {
    headText: 'Get In Touch',
    icon: 'comments',
    w0: 39,
    h0: 50,
}

export default function Contact() {
    const { platform } = useLayout();
    const colProps = platform === 'mobile'
        ? { xs: { span: 10, offset: 1 } }
        : { xs: { span: 6, offset: 3 }, lg: { span: 4, offset: 4 } }

    return (
        <Container fluid className="h-100">
            <Row className="h-100">
                <Col {...colProps} className="pt-5">
                    <Card header={header} classString="mb-5">
                        <div className="w-100 text-center rocky py-4">
                            <i className="fa fa-envelope fa-3x mb-3" style={{ color: 'var(--spark)' }}></i>
                            <h4 style={{ color: 'var(--light)' }}>Want to get in touch?</h4>
                            <p style={{ color: 'var(--light)' }}>Send me an email and I'll get back to you.</p>
                            <a href="mailto:patmikesdev@gmail.com"
                                className="btn btn-outline-light rocky mt-2 px-4 py-2"
                            >
                                <i className="fa fa-paper-plane me-2 spark"></i>
                                <span className="d-inline-block mt-1">patmikesdev@gmail.com</span>
                            </a>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}
