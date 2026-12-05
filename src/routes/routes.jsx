import { Route, Routes } from "react-router-dom"

import Home from "../container/home"
import Movies from "../container/Movies"
import Series from "../container/Series"
import DefaultLayout from "../layout/DefaultLayout"

function Router(){
    return(
        <Routes>
            <Route element={<DefaultLayout />}>
            <Route path="/" element={<Home />} /> 
            <Route path="/movies" element={<Movies />} />
            <Route path="/series" element={<Series />} />
            </Route>
        </Routes>
    )
}
export default Router;