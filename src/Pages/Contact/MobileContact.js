import { Button, Form, Card, Container, Row, Col } from 'react-bootstrap'
import { useState, useEffect } from 'react'
import Collapse from '#Components/Collapse'

const { Group, Control, Label } = Form
const { Header, Footer, Body } = Card

export default function MobileContact(props) {
    const { form, nameProps, emailProps, messageProps, attachments, fileUpload, submitHandler, uploadTrigger, attach } = props; 
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        setCollapsed(false);
    }, [])

    return (
        <Container className="mobileContainer" id="contactContainer">
            <Row >
                <Col xs={{ span: 10, offset: 1 }}>
                    <Collapse {...{ collapsed, setCollapsed, duration: 1200, delay: 800 }}>
                        <Card className="w-100 my-5 light border-0" >
                            <Body className="py-4" style={{ backgroundColor: 'rgb(0 0 0 /48%)', borderRadius: '20px' }}>
                                <h3 className="rocky spark text-center mb-2">Contact Patrick</h3>
                                <Form ref={form} method="POST" id='contactForm' className="mt-2" onSubmit={submitHandler}>
                                    <Group controlId='email' className="mb-3">
                                        <Label className="rocky">
                                            <i className="spark fa fa-at me-3"></i>
                                            Email Address
                                        </Label>
                                        <Control className="avenir" type="email" name="email" placeholder="I'll never share your email." {...emailProps}></Control>
                                    </Group>
                                    <Group controlId='name' className="mb-3">
                                        <Label className="rocky">
                                            <i className="spark fa fa-user-circle me-3"></i>
                                            Name
                                        </Label>
                                        <Control className="avenir" type="text" name="name" placeholder="How should I address you?" {...nameProps}></Control>
                                    </Group>
                                    <Group controlId='text' className="">
                                        <Label className="rocky">
                                            <i className="spark fa fa-scroll me-3"></i>
                                            Message
                                        </Label>
                                        <Control className="avenir" as="textarea" name="text" placeholder="How can I help you?" {...messageProps} rows={4}></Control>
                                    </Group>
                                    <Group controlId='attachment' className="mt-3">
                                        <Control ref={fileUpload} multiple={true} type="file" name='attachments' className="d-none" onInput={attach}></Control>
                                        <div className="d-flex flex-column">
                                            <Button className="rocky align-self-center light" type="button" style={{ backgroundColor: 'var(--dark)', borderColor: 'var(--spark)', width: 'fit-content' }} onClick={uploadTrigger}>
                                                <i className="fa fa-paperclip me-3 spark"></i>
                                                <span className="d-inline-block mt-1">{attachments.length === 0 ? 'Include' : 'Remove'} Attachments</span>
                                            </Button>
                                            {attachments.length > 0
                                                ? <ul className={`mt-2 mb-0 py-2 px-3 avenir rounded align-self-center`} style={{ backgroundColor: 'var(--semiDark)', width: 'fit-content' }}>
                                                    {attachments.map((file, i) => <li key={i} className="ms-3">{file.name}</li>)}
                                                </ul>
                                                : null
                                            }
                                            <Button form='contactForm' className="rocky align-self-center mt-3 light" type="submit" style={{ backgroundColor: 'var(--dark)', borderColor: 'var(--spark)', width: 'fit-content' }} onClick={submitHandler}>
                                                <span className="d-inline-block mt-1">Send</span>
                                                <i className="fa fa-paper-plane ms-3 spark"></i>
                                            </Button>
                                        </div>
                                    </Group>
                                </Form>
                            </Body>
                        </Card>
                    </Collapse>
                </Col>
            </Row>
        </Container>
    )
}