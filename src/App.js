import { Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import { LOGIN_ROUTE, REGISTER_ROUTE } from './constant/FormRouter';
import Register from './pages/Register';

function App() {
  return (
    <Routes>
      <Route path={'/'} element={<Login />} />
      <Route path={LOGIN_ROUTE} element={<Login />} />
      <Route path={REGISTER_ROUTE} element={<Register />} />
    </Routes>
  );
}

export default App;
