import { useEffect, useState } from 'react';
import type { AppView, CurriculumUnit, GradeLevel } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './components/HomePage';
import { UnitsPage } from './components/UnitsPage';
import { InteractiveLesson } from './components/InteractiveLesson';
import { GamesPage } from './components/GamesPage';
import { WorksheetsPage } from './components/WorksheetsPage';
import { ExamsPage } from './components/ExamsPage';
import { ProfilePage } from './components/ProfilePage';
import { LanguagePage } from './components/LanguagePage';

function AppShell() {
  const { user, profile, updateSelectedGrade } = useAuth();
  const [view, setView] = useState<AppView>('home');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(5);
  const [activeUnit, setActiveUnit] = useState<CurriculumUnit | null>(null);
  const [pendingUnit, setPendingUnit] = useState<CurriculumUnit | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authReason, setAuthReason] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (profile?.selectedGrade) {
      setSelectedGrade(profile.selectedGrade);
    }
  }, [profile?.selectedGrade]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    if (nextView !== 'lesson') {
      setActiveUnit(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGradeChange = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    if (user) {
      updateSelectedGrade(grade).catch(() => {
        // Already logged inside AuthContext
      });
    }
  };

  const openAuth = (reason?: string) => {
    setAuthReason(reason);
    setAuthModalOpen(true);
  };

  const handleStartUnit = (unit: CurriculumUnit) => {
    if (!user) {
      setPendingUnit(unit);
      openAuth(
        `"${unit.themeTitleEn}" interaktif dersine başlamak ve ilerlemeni kaydetmek için Google hesabınla ücretsiz giriş yap.`
      );
      return;
    }
    setActiveUnit(unit);
    setView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = () => {
    if (pendingUnit) {
      setActiveUnit(pendingUnit);
      setPendingUnit(null);
      setView('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F9] text-[#0F172A]">
      <Header
        currentView={view}
        onNavigate={navigate}
        onOpenAuth={() => openAuth()}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomePage
            isSignedIn={Boolean(user)}
            onNavigate={navigate}
            onOpenAuth={() => openAuth()}
            onSelectGrade={(grade) => {
              handleGradeChange(grade);
              navigate('units');
            }}
          />
        )}

        {view === 'units' && (
          <UnitsPage
            selectedGrade={selectedGrade}
            onChangeGrade={handleGradeChange}
            onStartUnit={handleStartUnit}
            onOpenAuth={openAuth}
          />
        )}

        {view === 'lesson' && activeUnit && (
          <InteractiveLesson
            unit={activeUnit}
            onExit={() => navigate('units')}
          />
        )}

        {['primary', 'middle', 'high', 'english', 'german'].includes(view) && (
          <LanguagePage
            view={view}
            onNavigate={navigate}
            onGrade={(grade) => {
              handleGradeChange(grade);
              navigate('units');
            }}
          />
        )}

        {view === 'games' && (
          <GamesPage
            selectedGrade={selectedGrade}
            onChangeGrade={handleGradeChange}
          />
        )}

        {view === 'worksheets' && (
          <WorksheetsPage
            selectedGrade={selectedGrade}
            onChangeGrade={handleGradeChange}
          />
        )}

        {view === 'exams' && (
          <ExamsPage
            selectedGrade={selectedGrade}
            onChangeGrade={handleGradeChange}
          />
        )}

        {view === 'profile' && (
          <ProfilePage
            onSelectGrade={(grade) => {
              handleGradeChange(grade);
              navigate('units');
            }}
            onSignedOut={() => navigate('home')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <AuthModal
        open={authModalOpen}
        reasonText={authReason}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingUnit(null);
        }}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
