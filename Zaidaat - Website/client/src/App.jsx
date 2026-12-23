import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import ServicesPage from './pages/ServicesPage';
import ProsPage from './pages/ProsPage';
import PostPropertyPage from './pages/PostPropertyPage';
import GetQuotesPage from './pages/GetQuotesPage';

export default function App() {
  const [selectedCity, setSelectedCity] = useState('All India');
  const [savedIds, setSavedIds] = useState([]);
  const [modalData, setModalData] = useState(null);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar selectedCity={selectedCity} onSelectCity={setSelectedCity} />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  selectedCity={selectedCity}
                  onSelectCity={setSelectedCity}
                  savedIds={savedIds}
                  onToggleSave={toggleSave}
                  onOpenModal={setModalData}
                />
              }
            />
            <Route
              path="/buy"
              element={
                <PropertiesPage
                  defaultIntent="Buy"
                  title="Buy Properties Across India"
                  subtitle="Flats, independent villas, plots, and commercial spaces."
                  selectedCity={selectedCity}
                  onSelectCity={setSelectedCity}
                  savedIds={savedIds}
                  onToggleSave={toggleSave}
                  onOpenModal={setModalData}
                />
              }
            />
            <Route
              path="/rent"
              element={
                <PropertiesPage
                  defaultIntent="Rent"
                  title="Rent Homes & Commercial Spaces"
                  subtitle="Verified apartments, hill cottages, and offices for rent."
                  selectedCity={selectedCity}
                  onSelectCity={setSelectedCity}
                  savedIds={savedIds}
                  onToggleSave={toggleSave}
                  onOpenModal={setModalData}
                />
              }
            />
            <Route
              path="/uttarakhand"
              element={
                <PropertiesPage
                  defaultIntent="All"
                  defaultState="Uttarakhand"
                  title="Uttarakhand Gateways"
                  subtitle="Dehradun, Rishikesh, Haridwar, Nainital, Haldwani, and Mussoorie."
                  selectedCity={selectedCity}
                  onSelectCity={setSelectedCity}
                  savedIds={savedIds}
                  onToggleSave={toggleSave}
                  onOpenModal={setModalData}
                />
              }
            />
            <Route
              path="/services"
              element={<ServicesPage onOpenModal={setModalData} />}
            />
            <Route
              path="/pros"
              element={
                <ProsPage
                  selectedCity={selectedCity}
                  onSelectCity={setSelectedCity}
                  onOpenModal={setModalData}
                />
              }
            />
            <Route path="/post-property" element={<PostPropertyPage />} />
            <Route
              path="/get-quotes"
              element={<GetQuotesPage selectedCity={selectedCity} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onSelectCity={setSelectedCity} />

        <BookingModal
          modalData={modalData}
          selectedCity={selectedCity}
          onClose={() => setModalData(null)}
        />
      </div>
    </BrowserRouter>
  );
}
