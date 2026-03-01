import { lazy } from 'react'
import Resume from '#Pages/Resume'
import About from '#Pages/About'
import Projects from '#Pages/Projects'
import Contact from '#Pages/Contact'
import Page404 from '#Pages/404'
import { Routes, Route } from 'react-router-dom';

//since I'm currently using a simplified process for storing all the blog articles, 
// splitting it into it's own chunk
//later on, plan to use Server Side rendering and only storing articles in DB
const Blog= lazy(() => import(
    /* webpackChunkName: "Blog" */
    '#Blog'))

//crucial detail was to use Routes as a wrapper around these nested Route Elements
function Infrastructure() {
    return (
        <Routes>
            <Route path='resume' element={<Resume />} />
            <Route path='about' element={<About />} />
            <Route path='projects' element={<Projects />} />
            <Route path='blog/*' element={<Blog />} />
            <Route path='contact' element={<Contact />} />
            <Route path='*' element={<Page404/>} />
        </Routes>
    )
}

export default Infrastructure; 