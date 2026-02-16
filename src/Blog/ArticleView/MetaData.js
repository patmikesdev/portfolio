import { useMemo, useCallback, useState, useRef } from 'react'; 
import { OverlayTrigger, Tooltip } from 'react-bootstrap'; 

export default function MetaData({currentArticle, rating, setRating, overallRating, setOverallRating}) {
    const date = useMemo(() => {
        if (!currentArticle) return null; 
        return (new Date(currentArticle.createdAt)).toLocaleDateString('en-us', { weekday: "short", year: "numeric", month: "long", day: "numeric" });
    }, [currentArticle])

    if (!currentArticle) return null;
    
    return (
        <>
            <h4 className="spark avenir text-end mb-0 me-2">
                    Post #<span id="postNumber">{currentArticle.postNumber}</span>
            </h4>
            <h5 className="text-end spark rocky me-2" id="postDate">{date}</h5>
            <Rating permalink={currentArticle.permalink} {...{rating, setRating, overallRating, setOverallRating}}></Rating>
        </>
    )
}

function Rating({ permalink, rating=0, setRating, overallRating, setOverallRating, classes = "", }) {
    //critical that for rating to get displayed across all scrollLayers (for ScrollingCards), it be declared above them and passed through
    const value = useMemo(() => (rating > 0 ? rating : overallRating.toFixed(3)) ,[rating, overallRating])

    const tooltip = useCallback((props) => {
        return (
            <Tooltip id="tooltip" {...props} style={{ ...props.style }}>
                {
                    rating > 0
                        ? <>
                            <span>You've rated this article: {value}</span> <br />
                            <span>Click a star to re-rate</span> < br />
                            <span>(Average Rating: {overallRating.toFixed(3)})</span> <br />
                        </>
                        : <>
                            <span>Overall Article Rating: {value}</span> <br />
                            <span>Click a star to rate!</span>

                        </>
                }
            </Tooltip>
        )
    }, [value, rating, overallRating])
    
    const rate = useCallback(e => {
        let newRating = parseInt(e.target.getAttribute('star')); 
        setRating(newRating); 
        fetch(`/api/blog/rate/${permalink}/${newRating}`)
            .then(r => r.json())
            .then(r => {
                setOverallRating(r.newOverallRating)
            })
    }, [])

    return (
        <OverlayTrigger
            placement="left"
            delay={{ show: 250 }}
            overlay={tooltip}
        >
            <div className={`${classes} d-flex justify-content-end rating float-end`} onClick={rate} style={{width: 'fit-content', right: 0}}>
                {(Array(5).fill('a')).map((el, i) => {
                    return (
                        <span className={`star fs-5 d-inline-block px-1 ${i < value ? 'spark' : ''}`} style={{}} key={i} star={i + 1}>★</span>
                    )
                })}
            </div>
        </OverlayTrigger>
    )

}
