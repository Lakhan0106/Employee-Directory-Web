import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from "./pages/Header/header";
import Dashboard from './pages/Dashboard/dashboard';
import NoMatch from './pages/NoMatch/nomatch';
import PostUser from './pages/Employee/postUser';
import 'bootstrap/dist/css/bootstrap.min.css';
import UpdateUser from './pages/Employee/UpdateUser';


function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/employee' element={<PostUser />} />
        <Route path='/employee/:id' element={<UpdateUser />} />
        <Route path='*' element={<NoMatch />} />
      </Routes>

    </>
  );
}

export default App;
