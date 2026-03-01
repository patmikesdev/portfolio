import { Container, Row, Col } from 'react-bootstrap'
import { ScrollingCard, ScrollingColumn } from '#Components/ScrollingCard'
import Spinner from "#Components/Spinner"
import Divider from "#Components/Divider"

function ComingSoon() {
    return (
        <div className="text-center py-5">
            {/* <i className="fa fa-tools fa-3x mb-3" style={{ color: 'var(--spark)' }}></i> */}
            <h3>Coming Soon</h3>
            <p className="">Projects are currently being assembled. Check back later!</p>
            <Divider classes="my-5" icon="tools" size="1"/>
            <Spinner options={{ lineWidth: 3, petals: 9, tailLength: 'short', radius: 50, persist: true, counterSpin: true }} />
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
