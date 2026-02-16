import ArticleRoutes from './ArticleView/ArticleRoutes.js'
import WideBlog from './WideBlog'
import './blogStyles.css'; 

export default function Blog() {
    // MOVED STATE MANAGEMENT INTO A CONTEXT PROVIDER, ./Context/Blog/Blog.js

    return (
        <WideBlog >
            <ArticleRoutes></ArticleRoutes>
        </WideBlog>
    )
}

