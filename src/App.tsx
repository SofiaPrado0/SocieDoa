
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';

import { RegisterNGO } from './pages/RegisterNGO';
import { RegisterCompany } from './pages/RegisterCompany';



import { NGODashboard } from './pages/ngo/Dashboard';
import { CreateProject } from './pages/ngo/CreateProject';

import { CompanyDashboard } from './pages/company/Dashboard';
import { ProjectList } from './pages/public/ProjectList';
import { ProjectDetails } from './pages/public/ProjectDetails';
import { InterestConfirm } from './pages/company/InterestConfirm';
import { Donation } from './pages/company/Donation';
import { MaterialDonation } from './pages/company/MaterialDonation';
import { Certificate } from './pages/company/Certificate';
import { EditProfile } from './pages/shared/EditProfile';

function AppRoutes() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro-ong" element={<RegisterNGO />} />
          <Route path="/cadastro-empresa" element={<RegisterCompany />} />
          <Route path="/causas" element={<ProjectList />} />
          <Route path="/projeto/:id" element={<ProjectDetails />} />
          
          <Route path="/ngo/dashboard" element={<NGODashboard />} />
          <Route path="/ngo/novo-projeto" element={<CreateProject />} />
          
          <Route path="/company/dashboard" element={<CompanyDashboard />} />
          <Route path="/interesse/:id" element={<InterestConfirm />} />
          <Route path="/doacao/:id" element={<Donation />} />
          <Route path="/doacao-material/:id" element={<MaterialDonation />} />
          <Route path="/company/certificados" element={<Certificate />} />
          
          <Route path="/perfil" element={<EditProfile />} />
          

          <Route path="*" element={<div className="container mt-4 text-center"><h2>Página não encontrada</h2></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
