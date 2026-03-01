import { useLayoutEffect, useEffect, useCallback, useRef, useState, useMemo } from 'react'
import { Row, Col, Container, Button } from 'react-bootstrap'
import {ScrollingCard, ScrollingColumn} from '#Components/ScrollingCard'
import Fallback from './Fallback'
import MetaData from './MetaData'
import useBlogContext from '#Context/Blog'
import Boundary from '#Components/Boundary'

export default function ArticleView({ Structure, data, styles }) {
    const { construction, currentArticleFetchProps } = useBlogContext()
    const { constructing, collectConstructedData, submitArticle } = construction; 
    const [getCurrentArticle, currentArticleStatus, currentArticle] = currentArticleFetchProps
    const articleBodyNode = useRef(null);
    const { mainTitle, shortTitle, icon, permalink } = data
    const [rating, setRating] = useState(0); //dummy initial value
    const [overallRating, setOverallRating] = useState(0); //dummy initial value
    const header = useMemo(() => {
        return {
            HeadElement: () => (
                <h2 className="px-3 m-0 mt-2 align-self-center position-absolute" style={{ zIndex: 2 }} >
                    {(!currentArticle && !constructing)
                        ? <>{<i className={`fa fa-hourglass-half`}></i>} <span className="d-inline-block ms-3 rocky spark" id="shortTitle">Loading...</span></>
                        : <>{icon ? <i className={`fa fa-${icon}`}></i> : '❖ '} <span className="d-inline-block ms-3 rocky spark" id="shortTitle">{shortTitle}</span></>
                    }
                </h2>
            ),
            w0: 39, 
            h0: 50,
            size: 90
        }
    }, [currentArticle, constructing])

    useLayoutEffect(() => {
        styles && styles.use(); 
        return () => {styles && styles.unuse()}
    }, [styles])

    useLayoutEffect(() => {
        getCurrentArticle(`/api/blog/${permalink}`)
    }, [data])

    useEffect(() => {
        if (!constructing) return; 
        collectConstructedData({
            ...data,
            //obnoxious, doesn't include whitespace between text-nodes, needed for text-index
            // bodyText: articleBody.current.textContent 
            //instead, useReducer will manually recurse over child Nodes to collect text content, see Blog Context
            articleBodyNode: articleBodyNode.current
        })
    }, [constructing, Structure, data])

    useEffect(() => {
        if (currentArticle) {
            setRating(currentArticle.individualRating || 0); 
            setOverallRating(currentArticle.overallRating || 0);
        }
    }, [currentArticle])

    return (
        <Boundary status={currentArticleStatus} fb={<Fallback header={header}></Fallback>}>
            <ScrollingColumn headSize={90}>
                <ScrollingCard header={header} id="articleContainer" classString="mb-5" last={true}>
                    <article style={{ minHeight: '87vh' }}>
                        <Container fluid className="mb-4 mt-3">
                            <Row className="">
                                <Col xs={{ span: 8 }} className="d-flex align-items-center justify-content-center">
                                    <h1 className="text-center rocky" id="articleTitle">{mainTitle}</h1>
                                </Col>
                                <Col xs={{ span: 4 }}>
                                    <MetaData currentArticle={currentArticle} {...{rating, setRating, overallRating, setOverallRating}}></MetaData>
                                </Col>
                            </Row>
                        </Container>
                        <Container fluid ref={articleBodyNode} id="articleBody">
                            <Structure></Structure>
                        </Container>
                    </article >
                    {constructing
                        ? <Container style={{ marginTop: 50 }}>
                            <Row >
                                <Col xs={{ span: 4, offset: 4 }} className="d-flex justify-content-center">
                                    <Button variant="warning" className="px-4 me-5" onClick={submitArticle}>
                                        <span className="rocky mt-1 d-inline-block">Submit</span>
                                    </Button>
                                </Col>
                            </Row>
                        </Container>
                        : null
                    }
                </ScrollingCard>
            </ScrollingColumn>
        </Boundary>
    )
}
