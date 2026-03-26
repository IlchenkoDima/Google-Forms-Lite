import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { CreateForm } from './pages/CreateForm';
import { FillForm } from './pages/FillForm';
import { Responses } from './pages/Responses';
import { Home } from './pages/Home';

export function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="logo">Forms Lite</div>
        
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
          Головна
        </NavLink>
        <NavLink to="/forms/new" className={({ isActive }) => isActive ? 'active' : ''}>
          Створити форму
        </NavLink>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forms/new" element={<CreateForm />} />
          <Route path="/forms/:id/fill" element={<FillForm />} />
          <Route path="/forms/:id/responses" element={<Responses />} />
        </Routes>
      </div>
    </Router>
  );
}