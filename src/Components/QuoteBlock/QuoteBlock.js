import Divider from '#Components/Divider'

export default function QuoteBlock(props) {
    const { quote, author, icon} = props
    return (
        <>
            <i className="fa fa-caret-right d-inline-block me-4"></i> <span className="text-wrap rocky h5" >{quote}</span>
            <p className="mx-5 mb-0 mt-2 spark fst-italic" style={{textIndent: 'none'}}>--{author}</p>
            <Divider icon={'comment-dots'}></Divider>
        </>
    )
}