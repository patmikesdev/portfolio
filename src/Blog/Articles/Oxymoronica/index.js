import { Row, Col, Container, Image } from 'react-bootstrap'
import {data } from './content.js'
import styles from './styles.lazy.css'
import Divider from '#Components/Divider'
import QuoteBlock from '#Components/QuoteBlock'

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
                    <p> I recently came across a book, titled <span className="text-decoration-underline">Oxymoronica</span> by Dr. Mardy Grothe, which is a collection of the paradoxical sayings of artists, writers, scientists, philosophers and such throughout history. These luminaries have all been drawn to crafting these curiously self-contradicting expressions because "by concisley illuminating those contradictions at the very heart of our lives, they have proven to be particularly powerful devices for ensnaring truth." More poetically, "a paradox is a truth standing on its head to attract our attention."</p>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                    <hr className="mb-4"></hr>
                    <QuoteBlock {...quotes[0]}></QuoteBlock>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                    <p>Sure -- building a website or app may not be <span className="fst-italic">quite</span> as complex as building a house. If my experience with this site is any indication though, the principle is just as applicable to a developer and their portfolio. Not that it stops anyone from doing it anyways, but still, it got me thinking.  </p>
                    <p>While reading through the book I couldn't help but notice how many of these sayings, particularly those from the artists and authors, resonated with experiences I've had as I've been learning to write code. </p>
                    <p>This was perhaps no where more true than when it comes to the subject of <span className="spark">perfectionism</span> in ones work. I may be projecting somewhat here, but I'd be willing to wager that on the whole, given the attention to detail required of those drawn to programming, many coders besides myself have likely done battle with the urge to <span className="fst-italic">always</span> have "just a few more minor tweaks" before we'll declare a project as being officially ready for the world. </p>
                </Col>
            </Row>
        </>
    )
}

const quotes = [
    {
        quote: '"No architect should ever design their own home. Otherwise it will never be finished"',
        author: 'Anonymous',
    },
]