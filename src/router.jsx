import { Route, Routes } from 'react-router'
import FormComp from './form'
import NavbarComp from './navbar'

const RouterComp = () => {
  return (
    <div>
        <NavbarComp/>
        <Routes>
            <Route path='/form' element={<FormComp/>}/>
        </Routes>
    </div>
  )
}

export default RouterComp