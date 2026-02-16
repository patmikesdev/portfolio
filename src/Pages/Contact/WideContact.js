import { Button, Form, Card, Container, Row, Col, OverlayTrigger, Tooltip } from 'react-bootstrap'

const { Group, Control, Label } = Form
const { Header, Footer, Body } = Card

export default function WideContact(props) {
    const { form, nameProps, emailProps, messageProps, attachments, fileUpload, submitHandler, uploadTrigger, attach } = props; 

    return (
        <Container fluid className="mt-5 ps-md-4" id="contactContainer">
            <Row>
                <Col xs={12} md={6}>
                    <Card className="w-100 my-5 light border-0" style={{}}>
                        <Header className="h3 rocky spark border-0">
                            Contact Patrick
                        </Header>
                        <Body className="">
                            <Form ref={form} method="POST" id='contactForm' className="mt-4" onSubmit={submitHandler}>
                                <Group controlId='email' className="mb-3">
                                    <Label className="rocky">
                                        <i className="spark fa fa-at me-3"></i>
                                        Email Address
                                    </Label>
                                    <Control className="avenir" type="email" name="email" placeholder="I'll never share your email, I promise." {...emailProps}></Control>
                                </Group>
                                <Group controlId='name' className="mb-3">
                                    <Label className="rocky">
                                        <i className="spark fa fa-user-circle me-3"></i>
                                        Name
                                    </Label>
                                    <Control className="avenir" type="text" name="name" placeholder="How should I address you?" {...nameProps}></Control>
                                </Group>
                                <Group controlId='text' className="mb-3">
                                    <Label className="rocky">
                                        <i className="spark fa fa-scroll me-3"></i>
                                        Message
                                    </Label>
                                    <Control className="avenir" as="textarea" name="text" placeholder="What can I do for you?" {...messageProps} rows={3} style={{ minHeight: 'fit-content' }}></Control>
                                </Group>
                                <Group controlId='attachment' className="">
                                    <Control ref={fileUpload} multiple={true} type="file" name='attachments' className="d-none" onInput={attach}></Control>
                                </Group>
                            </Form>
                        </Body>
                        <Footer className="p-0  border-0 px-3">
                            <div className="d-flex justify-content-between">
                                <OverlayTrigger
                                    placement="right"
                                    delay={{ show: 250 }}
                                    overlay={renderTooltip}
                                >
                                    <Button className="rocky" type="button" variant="secondary" onClick={uploadTrigger}>
                                        <i className="fa fa-paperclip me-3 spark"></i>
                                        <span className="d-inline-block mt-1">{attachments.length === 0 ? 'Include' : 'Remove'} Attachments</span>
                                    </Button>
                                </OverlayTrigger>
                                <Button form='contactForm' className="rounded px-4 py-2" variant="secondary" type="submit">
                                    <span className="d-inline-block rocky mt-1">Send</span>
                                    <i className="fa fa-paper-plane ms-3 spark"></i>
                                </Button>
                            </div>
                            {attachments.length > 0
                                ? <ul className={`ms-5 mt-4 p-3 avenir rounded`} style={{backgroundColor: 'var(--semiDark)', width: 'fit-content'}}>
                                    {attachments.map((file, i) => <li key={i} className="ms-3">{file.name}</li>)}
                                </ul>
                                : null
                            }
                        </Footer>
                    </Card>
                </Col>
            </Row>
        </Container>
    )

}

function renderTooltip(props) {
    return <Tooltip id="tooltip" {...props} style={{ ...props.style }}>
        {'(Use Shift or Command \u2318 Keys to select multiple files at once.)'}
    </Tooltip>
}