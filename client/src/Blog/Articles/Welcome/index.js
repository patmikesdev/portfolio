import { Row, Col, Container, Image } from 'react-bootstrap'
import {data, bodyContents} from './content.js'
import styles from './styles.lazy.css'
import tagline from './TLM_tagline.png'
import sign from './TLM_sign.jpg'
import Divider from '#Components/Divider'
import {ScrollingCardImg} from '#Components/ScrollingCard'

export default {Structure, data, styles}

function Structure() {
    return (
        <>
            <Row>
                <Col xs={{span: 8, offset: 2}}>
                    <Divider size={2} classes="mb-4"></Divider>
                </Col>
                <Col xs={12}>
                    <p>Welcome, and thanks for checking out my developer blog! I got inspired to start this project after reading <span className="text-decoration-underline">The Complete Software Developers Career Guide</span> by John Sonmez. While I don't anticipate this transforming into the nucleus of an entire career the way his did, he still made a compelling case for why this would be a worthwhile endeavor for me to pursue. Hopefully, after spending some time here, you'll agree.</p>
                    <p>One of the primary motivations behind this was that, beyond simply expanding my 'digital presence', writing this sort of content could be a great way to demonstrate my passion for this work and a commitment to continually honing my craft. As such, it aligns perfectly with the broader aims of my entire portfolio and I thought it could fit right at home as a piece to it.</p>
                    <p>What's more, constructing the underlying framework for this blog itself promised to be an interesting project in its own right and a challenging opportunity both to develop and showcase some of my skills. For instance: </p>
                    <ul>
                        <li>
                            If I’m going to write a a series of tutorial articles like I intend, I figured it would greatly increase their accessibility to implement a search feature with a MongoDB text index. Each article document also contains an array of keyword strings which, in addition to the title string and assigned greater weights by the text index than the body content so as to return those results most relevant to any particular query.
                        </li>
                        <li>
                            Constructing my own article composition pipeline also allowed me to really streamline and customize the whole development process. I can create each article exactly as if I was making a simple static page, with all manner of styling, highlighting, inserted graphics, etc. Once I’m ready, with the click of a (private) button, a simple script isolates all the text content, combines it with the other metadata such as keywords I’ve selected, and posts the article to my database via an ‘upsert’ that will either update a pre-existing document or insert a new one. 
                        </li>
                        <li>
                            Finally, anticipating that point further down the line once I’ve compiled a hefty collection of articles, I want to ensure that this blog page does not weigh down the performance and load-time of the rest of my portfolio.  Each article thus utilizes code-splitting so that it can be “lazily loaded” on demand instead of bloating the size of a single bundle. This will also enable the more permanent portions of this portfolio to be cached without requiring a re-download every time I update or post an article. 
                        </li>
                    </ul>
                </Col>
            </Row>
            <Row className="mb-4">
                <Col xs={6}>
                    <p>
                    I began writing these articles while I was enrolled as a student with The Last Mile. If you’re unfamiliar, T.L.M. is a nonprofit organization dedicated to helping incarcerated persons spend their time productively by learning the skills required by a career in modern web development. They do amazing work and I owe them an immense debt of gratitude for the innumerable ways they’ve helped me grow as a professional and as a person. 
                    </p>
                </Col>
                <Col xs={{span: 5}} className="d-flex mb-4 px-4">
                    <ScrollingCardImg src={tagline} classes="" wrapperClasses="p-4" style={{borderRadius: 'none', position: 'relative', top: '-10px'}}></ScrollingCardImg>
                </Col>
            </Row>
            <Row>
                <Col xs={{ span: 3 }} className="position-relative">
                    <ScrollingCardImg src={sign} classes="m-3"></ScrollingCardImg>
                </Col>
                <Col xs={{span: 7, offset: 1}} className="">
                    <p className="">
                            Ultimately, I envision this personal blog of mine serving as the prototype for a wider platform for all the students of The Last Mile. My idea is that each student would have a similar sort of blog. They can gain some valuable practice in technical writing and also start producing content for their own future developer portfolios. But here’s the proposed “killer feature”: if all their articles are submitted into a similar sort of database as the one I’ve designed for this blog, future students will be able to utilize them. You see, there are MANY obstacles to learning web development while incarcerated, but if successful, this sort of platform could help future students overcome many of them through collaboration. They could produce their own collection of tutorials written by people who faced the exact same obstacles and learned how to conquer them using the same suite of tools available to their audience. 
                    </p>
                </Col>
            </Row>
            <Row className="mt-4">
                <Col xs={12}>
                    <p>
                    Perhaps by the time you’re reading this, I will have had the opportunity to bring this vision to life. For now, thanks again for checking out my blog, and I hope you find these coding topics as interesting as I have.  
                    </p>
                </Col>
            </Row>
            <Row>
                <Col xs={8}>
                    <Divider size={2} classes="mt-4 mb-3"></Divider>
                </Col>
                <Col xs={4} className="d-flex">
                    <p className="text-end me-5 align-self-center mb-0">
                        --Sincerely, <br /> Patrick Mikes
                    </p>
                </Col>
            </Row>
        </>
    )
}