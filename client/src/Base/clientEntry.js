//ENTRY POINT FOR WEBPACK WHEN process.env.REACT_APP_SPLIT_CODE = false

import { createRoot } from "react-dom/client";
import index from './index.js'
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Infrastructure from './Infrastructure'

const { AllContextProvider, Scaffolding, Home} = index

const root = createRoot(document.getElementById('root'))
root.render(
    <BrowserRouter>
        <Routes>
            <Route element={<AllContextProvider />}>
                <Route path="/" element={<Scaffolding />}>
                    <Route index element={<Home />} />
                    <Route path="/*" element={<Infrastructure />}></Route>
                    {/* ROUTES SPLIT INTO INFRASTRUCTURE BUNDLE */}
                    {/* <Route path='resume' element={<Resume />} />
                    <Route path='about' element={<About />} />
                    <Route path='projects' element={<Projects />} />
                    <Route path='blog' element={<Blog />} />
                    <Route path='contact' element={<Contact />} /> */}
                    {/* <Route path='*' element={<h1>404 NOT FOUND</h1>} /> */}
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
)

if (module.hot) {
    module.hot.accept('./index.js')
    root.render(
        <BrowserRouter>
            <Routes>
                <Route element={<AllContextProvider />}>
                    <Route path="/" element={<Scaffolding />}>
                        <Route index element={<Home />} />
                        <Route path="/*" element={<Infrastructure />}></Route>

                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}