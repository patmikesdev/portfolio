// import ArticleRoutes from './ArticleView/ArticleRoutes.js'
import WideBlog from './WideBlog'
import MobileBlog from './MobileBlog'
import ComingSoon from './ComingSoon'
import useLayout from '#Context/Layout'
import './blogStyles.css';

export default function Blog() {
    // MOVED STATE MANAGEMENT INTO A CONTEXT PROVIDER, ./Context/Blog/Blog.js
    const { platform } = useLayout();

    if (platform === 'desktop' || platform === 'tablet') {
        return (
            <WideBlog>
                <ComingSoon />
            </WideBlog>
        )
    }
    else {
        return <MobileBlog />
    }
}
