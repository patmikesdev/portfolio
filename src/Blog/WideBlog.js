// import { useCallback, useRef, useState, useMemo } from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import Card from '#Components/Card'
import Boundary from '#Components/Boundary'
import useBlogContext from '#Context/Blog'
import List from './ArticleView/List.js'

const { Group, Control, Label, Check } = Form

const searchCard = {
    header: {
        headText: 'Search',
        icon: 'search',
        w0: 86,
        h0: 77,
    },
    id: 'blogSearch',
    classString: "mb-3 blogSearchBox"
}
const listCard = {
    header: {
        headText: 'Articles',
        icon: 'scroll',
        w0: 704,
        h0: 6,
    },
    id: 'listing',
    classString: 'articleCard h-100'
}

// export default function WideBlog(/*{ form, textQueryProps, filterProps, submitSearch, Articles, articleListFetchProps }*/) {
export default function WideBlog({ children }) {
    const { blogSearchFormRef,
        textQueryProps,
        filterProps,
        submitSearch,
        construction,
        articleListFetchProps } = useBlogContext()
    
    const { constructing, submitArticle } = construction; 
    const [getArticles, status, articles] = articleListFetchProps 

    return (
        <Container fluid className="h-100">
            <Row className="h-100 px-3 blogRow" >
                <Col xs="3" className="d-flex flex-column pe-3 pe-xl-5" style={{ height: '87vh' }} >
                    <Card {...searchCard}>
                        <Form ref={blogSearchFormRef} method="POST" id='contactForm' className="w-100" onSubmit={submitSearch}>
                            <Group controlId='blogSearch' className="mb-3">
                                <Control className="avenir" type="text" name="blogSearch" placeholder="Enter Search Terms..." {...textQueryProps}></Control>
                            </Group>
                            <hr className="my-2"/>
                            <Group >
                                <Row>
                                    <Col xs={3} className="d-flex flex-column justify-content-center align-items-center">
                                        <i className="spark fa fa-sort"></i>
                                        <Label className="rocky mb-0">Sort?</Label>
                                    </Col>
                                    <Col xs={9} className="d-flex flex-column justify-content-center align-items-start">
                                        <Check inline className="me-0" type="radio" name='filter'
                                            label={<span><i className="fa fa-calendar-alt d-inline-block ms-1" style={{ width: '2rem' }}></i>Date</span>}
                                            value="Date" checked={filterProps.value === "Date"} onChange={filterProps.onChange}>
                                        </Check>
                                        <Check inline className="me-0" type="radio" name='filter'
                                            label={<span><i className="fa fa-star-half-alt d-inline-block ms-1" style={{ width: '2rem' }}></i>Rating</span>}
                                            value="Rating" checked={filterProps.value === "Rating"} onChange={filterProps.onChange}>
                                        </Check>
                                        <Check inline className="me-0" type="radio" name='filter'
                                            label={<span><i className="fa fa-window-restore d-inline-block ms-1" style={{ width: '2rem' }}></i>Views</span>}
                                            value="Views" checked={filterProps.value === "Views"} onChange={filterProps.onChange}>
                                        </Check>
                                    </Col>
                                </Row>
                            </Group>
                            <hr className="mt-2"/>
                            <div className="d-flex justify-content-end">
                                <Button className="rocky mb-2" variant="outline-light" type="submit">
                                    <span className="d-inline-block mt-1">Search</span>
                                    <i className="fa fa-search-plus ms-3 spark"></i>
                                </Button>
                            </div>
                        </Form>
                    </Card>
                    <div className="position-relative mb-4" style={{ flexGrow: 1, }}>
                        <Card {...listCard}>
                            <Boundary status={status}>
                                <List list={articles && articles.list}></List>
                            </Boundary>
                        </Card>
                    </div>

                </Col>
                <Col xs={{ span: 9 }} style={{}} className="">
                    {children}
                </Col>
            </Row>
        </Container>
    )
}

