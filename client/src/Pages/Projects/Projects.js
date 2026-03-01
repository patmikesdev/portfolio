import { Container, Row, Col } from 'react-bootstrap'
import { ScrollingCard, ScrollingColumn } from '#Components/ScrollingCard'

function ComingSoon() {
    return (
        <div className="text-center py-5">
            <i className="fa fa-tools fa-3x mb-3" style={{ color: 'var(--spark)' }}></i>
            <h3>Coming Soon</h3>
            <p className="text-muted">Projects are currently being assembled. Check back later!</p>
        </div>
    )
}

const comingSoonCard = {
    header: {
        headText: "Projects",
        icon: 'tools',
    },
    id: 'coming-soon',
    Element: ComingSoon,
}

export default function Projects() {
    return (
        <Container className="pt-0 rocky h-100" fluid>
            <Row className="h-100">
                <Col xs={12} md={{ span: 8, offset: 2 }} lg={{ span: 6, offset: 3 }} className="h-100">
                    <ScrollingColumn>
                        <ScrollingCard {...{ ...comingSoonCard, classString: "mb-5", index: 0, last: true }} />
                    </ScrollingColumn>
                </Col>
            </Row>
        </Container>
    )
}
