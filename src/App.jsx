import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import VehiclePage from './pages/VehiclePage';
import Reservation from './pages/ReservationPage';
import DemoDrive from './pages/TestDrivePage';
import { Routes, Route } from 'react-router-dom';

export default function App() {

  return (
    <>
    <div className="min-h-screen flex flex-col bg-neutral-900">
      
      <Header />

      <main className="flex-1">  
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/vehicles" element={<VehiclePage/>} />
        <Route path="/reservation" element={<Reservation/>}/>
        <Route path="/demo" element={<DemoDrive/>}/>
      </Routes>
      </main>

      <Footer />
    </div>
    </>
  );

}
