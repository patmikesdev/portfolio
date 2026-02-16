import {useRef } from 'react'
import {Link} from 'react-router-dom'

export default function ArticleList({ list }) {
    //dealing with scrollbar in articleList component
    const listBodyParent = useRef(null)
    const listBody = useRef(null)

    if (!list) {
        return (
            <p>No Articles found :-(</p>
        )
    }
    return (
        <div ref={listBodyParent} className="position-absolute" style={{maxHeight: '100%', overflowY: 'overlay'}}>
            <div ref={listBody} className="" style={{ height: '1000px' }}>
                {list.map((article, idx) => <ListEntry key={idx} article={article}></ListEntry>)}
            </div>
        </div>
    )
}

function ListEntry({ article }) {
    const { title, blurb, date, overallRating, permalink } = article
    let postDate = new Date(date).toLocaleDateString('en-us', { weekday: "short", year: "numeric", month: "long", day: "numeric" })
    return (
        <div className="mb-4">
            <h5 ><Link to={`/blog/${permalink}`} className="rocky spark">{title}</Link></h5>
            <span className="avenir">{blurb}</span>
            <span className="me-3 mt-3" style={{ float: 'right' }}>{postDate}</span>
        </div>
    )
}