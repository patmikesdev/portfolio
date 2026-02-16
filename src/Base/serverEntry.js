// ABANDONED SSR FOR THIS PROJECT

// import { renderToString } from "react-dom/server";
// import { Card } from 'react-bootstrap'
// import { lazy } from 'react'
// import index from './index.js'
// import { Route, Routes, StaticRouter, StaticRouterProvider, createStaticRouter, createStaticHandler } from "react-router-dom/server";
// import './base.css'
// import {Headers, Request} from 'node-fetch' //had to use v2

// const { AllContextProvider, Scaffolding, Home, Infrastructure } = index
// //Code Splitting: bulk of site content separated from initial landing bundle to increase first page load speed
// //magic comment to give chunk name, see https://devdocs.tlm.cloud/webpack~5/concepts/under-the-hood
// // const Infrastructure = lazy(() => import(
// //     /* webpackChunkName: "Infrastructure" */
// //     './Infrastructure'))

// // let routes = (
// //     <Routes>
// //         <Route element={<AllContextProvider />}>
// //             <Route path="/" element={<Scaffolding />}>
// //                 <Route index element={<Home />} />
// //                 <Route path="/*" element={<Infrastructure />}></Route>
// //             </Route>
// //         </Route>
// //     </Routes>
// // )

// // console.log(process.env.__SSR__) //eslint-disable-line no-undef
// // console.log(chalk.keyword('tomato').bold('TYPEOF WINDOW: ', (typeof window))); 

// let routes = [
//     {
//         element: <AllContextProvider />, 
//         children: [
//             {
//                 element: <Scaffolding />,
//                 path: '/',
//                 children: [
//                     {
//                         element: <Home />,
//                         index: true
//                     }, 
//                     {
//                         element: <Infrastructure />,
//                         path: '/*'
//                     }
//                 ]
//             }
//         ]
//     }
// ]

// let handler = createStaticHandler(routes)

// export default async function render(req, res) {
//     console.log('RENDER HIT')
//     let fetchRequest = createFetchRequest(req, res); 
//     let context = await handler.query(fetchRequest); 
//     let router = createStaticRouter(handler.dataRoutes, context)
//     let html = renderToString(
//         <StaticRouterProvider router={router} context={context}/>
//     )
//     console.log(html)

//     // let body = renderToString(routes)
//     // let body = renderToString(<StaticRouterProvider router={router} context={{}} />)
//     // let body = renderToString(<div>HEy THERE!</div>)
//     let body = renderToString(<Card>
//         <div>WELL THEN...</div>
//     </Card>)
//     res.send(body)
// }


// function createFetchRequest(req, res) {
//     let origin = `${req.protocol}://${req.get("host")}`;
//     let url = new URL(req.url, origin); 
//     let controller = new AbortController(); 
//     res.on("close", () => controller.abort()); 
//     let headers = new Headers(); 
//     for (let [key, values] of Object.entries(req.headers)) {
//         if (values) {
//             if (Array.isArray(values)) {
//                 for (let value of values) {
//                     headers.append(key, value)
//                 }
//             }
//             else {
//                 headers.set(key, values)
//             }
//         }
//     }
//     let init = {
//         method: req.method,
//         headers, 
//         signal: controller.signal,
//     }
//     if (req.method !== "GET" && req.method !== "HEAD") {
//         init.body = req.body
//     }
//     return new Request(url.href, init)
// }