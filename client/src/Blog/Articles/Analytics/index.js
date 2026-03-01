import { Row, Col, Container, Image } from 'react-bootstrap'
import {data } from './content.js'
import styles from './styles.lazy.css'
import Divider from '#Components/Divider'

export default {Structure, data, styles}

function Structure() {
    return (
        <>
            <Row>
                <Col xs={{span: 8, offset: 2}}>
                    <Divider size={2} classes="mb-4"></Divider>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                    <p> This is a short tutorial article explaining how I implemented analytics tracking for things like ratings, views, and visitors for each of my blog articles. </p>
                </Col>
            </Row>
        </>
    )
}
