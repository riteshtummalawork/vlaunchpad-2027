import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { AuthProvider } from '@/contexts/AuthContext';
import { DemoAuthProvider } from '@/contexts/DemoAuthContext';
import { AccountLayout } from '@/components/account/AccountLayout';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const OrganisersPage = lazy(() => import('@/pages/OrganisersPage'));
const CompetitionPage = lazy(() => import('@/pages/CompetitionPage'));
const EligibilityPage = lazy(() => import('@/pages/EligibilityPage'));
const SchedulePage = lazy(() => import('@/pages/SchedulePage'));
const SpeakersPage = lazy(() => import('@/pages/SpeakersPage'));
const MentorsPage = lazy(() => import('@/pages/MentorsPage'));
const PrizesPage = lazy(() => import('@/pages/PrizesPage'));
const PreviousEditionsPage = lazy(() => import('@/pages/PreviousEditionsPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const SponsorsPage = lazy(() => import('@/pages/SponsorsPage'));
const TeamPage = lazy(() => import('@/pages/TeamPage'));
const FaqsPage = lazy(() => import('@/pages/FaqsPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const RegisterPage = lazy(() => import('@/pages/RegisterPage'));
const PortalPage = lazy(() => import('@/pages/PortalPage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const SignInPage = lazy(() => import('@/pages/SignInPage'));
const OverviewPage = lazy(() => import('@/pages/account/OverviewPage'));
const AccountTeamPage = lazy(() => import('@/pages/account/TeamPage'));
const AccountDeckPage = lazy(() => import('@/pages/account/DeckPage'));
const DeskPage = lazy(() => import('@/pages/account/DeskPage'));

function RouteLoadingFallback() {
  return (
    <div className="min-h-[70dvh] flex items-center justify-center surface-paper">
      <div className="font-mono-tech text-xs text-[var(--text-dark-muted)]">
        Loading V-LaunchPad 2027…
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DemoAuthProvider>
        <SiteLayout>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/organisers" element={<OrganisersPage />} />
              <Route path="/competition" element={<CompetitionPage />} />
              <Route path="/eligibility" element={<EligibilityPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/speakers" element={<SpeakersPage />} />
              <Route path="/mentors" element={<MentorsPage />} />
              <Route path="/prizes" element={<PrizesPage />} />
              <Route path="/previous-editions" element={<PreviousEditionsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/portal" element={<PortalPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/sign-in" element={<SignInPage />} />
              <Route path="/dashboard" element={<AccountLayout />}>
                <Route index element={<OverviewPage />} />
                <Route path="team" element={<AccountTeamPage />} />
                <Route path="deck" element={<AccountDeckPage />} />
                <Route path="desk" element={<DeskPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </SiteLayout>
        </DemoAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
