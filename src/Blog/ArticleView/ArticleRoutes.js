import { Routes, Route } from 'react-router-dom';
import ArticleView from './ArticleView.js'
import Welcome from '../Articles/Welcome/index.js'
import Oxymoronica from '../Articles/Oxymoronica/index.js'
import Analytics from '../Articles/Analytics/index.js'

// TODO add check using NODE_ENV to determine whether to render Constructor route or not
export default function ArticleRoutes() {
    return (
        <Routes>
            <Route index element={<ArticleView {...Welcome} />} />
            <Route path='Constructor' element={<ArticleView {...Analytics} />} /> 
            <Route path='oxymoronica' element={<ArticleView {...Oxymoronica} />} />
            <Route path='analytics' element={<ArticleView {...Analytics} />} />
            <Route path='welcome' element={<ArticleView {...Welcome} />} />
            <Route path='*' element={<ArticleView />} />
        </Routes>
    )
}