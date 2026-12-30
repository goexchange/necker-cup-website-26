import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import React, { useEffect } from 'react';
import { ReservationFormProvider } from '@/app/context/ReservationFormContext';
import { Layout } from '@/app/components/Layout';
import { HomePage } from '@pages/HomePage';
import { ItineraryPage } from '@pages/ItineraryPage';
import { PressPage } from '@pages/PressPage';
import { TennisPage } from '@pages/TennisPage';
import { CharityPage } from '@pages/CharityPage';
import { ExperiencePage } from '@pages/ExperiencePage';
import { GalleryPage } from '@pages/GalleryPage';
import { PackagesPage } from '@pages/PackagesPage';
import { SponsorshipPage } from '@pages/SponsorshipPage';
import { TalentPage } from '@pages/TalentPage';
import { SponsorEmailPage } from '@pages/SponsorEmailPage';
import { ArtistInvitePage } from '@pages/ArtistInvitePage';
import { LucaFaloniExactPage } from '@pages/LucaFaloniExactPage';

const AgentPagePicker = import.meta.env.DEV
  ? React.lazy(() => import('@/components/dev/AgentPagePicker'))
  : null;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ReservationFormProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="packages" element={<PackagesPage />} />
            <Route path="itinerary/2027" element={<ItineraryPage />} />
            <Route path="press" element={<PressPage />} />
            <Route path="talent" element={<TalentPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="sponsorship" element={<SponsorshipPage />} />
            <Route path="charity" element={<CharityPage />} />
            <Route path="tennis" element={<TennisPage />} />
          </Route>
          <Route path="sponsor-email" element={<SponsorEmailPage />} />
          <Route path="artist" element={<ArtistInvitePage />} />
          <Route path="artist-invite-2026" element={<Navigate to="/artist" replace />} />
          <Route path="partnerships/luca-faloni-2026" element={<LucaFaloniExactPage />} />
        </Routes>
      </ReservationFormProvider>
      {AgentPagePicker ? (
        <React.Suspense fallback={null}>
          <AgentPagePicker />
        </React.Suspense>
      ) : null}
    </BrowserRouter>
  );
}
