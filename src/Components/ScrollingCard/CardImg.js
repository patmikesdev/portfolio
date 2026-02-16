import { Image } from 'react-bootstrap'

export default function ScrollingCardImg({ src, style = {}, classes = '', wrapperClasses='' }) {
    //component intended to allow img to adapt to width AND height of specified area in card
    // typical use case is when it's displayed in a column adjacent to some text, will use the height of the text Element
    // requires that the parent Column is set to position relative I did this with a .row>* selector in styles.css

    return (
        <div className={`position-absolute h-100 w-100 d-flex justify-content-center align-items-center ${wrapperClasses}`}>
            <Image fluid src={src} className={`position-relative ${classes}`} style={{borderRadius: '10px', maxHeight: '100%', ...style}}></Image>
        </div>
    )
}