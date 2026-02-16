import Divider from '#Components/Divider'

export default function QuoteBlock(props) {
    const { quote, author, title, commentary, divider } = props
    return (
        // <>
        // <div className="d-flex flex-wrap rocky w-100">
        //     <p className="align-self-center mb-0 justify-self-start" style={{ flexBasis: '360px', flexGrow: 1 }}>{quote}</p>
        //     <p className="text-end mb-0 spark align-self-center" style={{ flexGrow: 0, flexShrink: 0, marginLeft: 'auto' }}>— {author}<br></br><cite><small>{title}</small></cite></p>
        // </div>
        // <hr></hr>
        // <p className="mb-0" style={{ textIndent: '2rem' }}>{commentary}</p>
        // <div className="d-flex justify-content-center mb-4">
        //     <hr style={{ flexGrow: 1 }}></hr>
        //     <i className="fa fa-atom align-self-center mx-2 spark" style={{ height: 'fit-content' }}></i>
        //     <hr style={{ flexGrow: 1 }}></hr>
        // </div>
        // </>
        <>
            <i className="fa fa-caret-right d-inline-block me-4"></i> {quote}
            <span className="d-inline-block ms-4 mt-2 spark" style={{ float: 'right' }}>
                <span className="d-inline-flex justify-content-end w-100">— {author}</span>
                <br></br>
                <cite><small>{title}</small></cite>
            </span>
            <hr className="ms-3"></hr>
            <p className="mb-0 ms-3" style={{ clear: 'right', textIndent: '2rem' }}>{commentary}</p>
            <Divider icon={divider?.icon || "atom"} classes={divider?.classes || ''} ></Divider>
        </>
    )
}