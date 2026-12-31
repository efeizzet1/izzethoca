import { useEffect, useState } from 'react';
import type { AppView, CurriculumUnit, GradeLevel, TrackLang, UserRole } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import Footer from './components/Footer';
import { AuthModal, type AuthModalMode } from './components/AuthModal';
import { HomePage } from './components/HomePage';
import { UnitsPage } from './components/UnitsPage';
import { InteractiveLesson } from './components/InteractiveLesson';
import { GamesPage } from './components/GamesPage';
import { WorksheetsPage } from './components/WorksheetsPage';
import { ExamsPage } from './components/ExamsPage';
import { ProfilePage } from './components/ProfilePage';
import SchoolStagePage from './components/SchoolStagePage';
import LanguageCoursePage from './components/LanguageCoursePage';
import ToolsPage from './components/ToolsPage';
import { GrammarPage } from './components/GrammarPage';
import { BusinessEnglishPage } from './components/BusinessEnglishPage';
import { ResourcesPage } from './components/ResourcesPage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { TeacherClassesPage } from './components/TeacherClassesPage';
import { AboutPage, type AboutSection } from './components/AboutPage';
import { getUnitByKey } from './data/curriculum';

function AppShell() {
  const { user, profile, needsOnboarding, updateSelectedGrade } = useAuth();
  const [view, setView] = useState<AppView>('home');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(5);
  const [activeUnit, setActiveUnit] = useState<CurriculumUnit | null>(null);
  const [pendingUnit, setPendingUnit] = useState<CurriculumUnit | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('login');
  const [authReason, setAuthReason] = useState<string | undefined>(undefined);
  const [aboutSection, setAboutSection] = useState<AboutSection>('about');

  useEffect(() => {
    if (profile?.selectedGrade) {
      setSelectedGrade(profile.selectedGrade);
    }
  }, [profile?.selectedGrade]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    if (nextView === 'about') {
      setAboutSection('about');
    }
    if (nextView !== 'lesson') {
      setActiveUnit(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAbout = (section: AboutSection) => {
    setAboutSection(section);
    setView('about');
    setActiveUnit(null);
    if (section === 'about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGradeChange = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    if (user) {
      updateSelectedGrade(grade).catch(() => {
        // Already logged inside AuthContext
      });
    }
  };

  const openAuth = (reason?: string, mode: AuthModalMode = 'login') => {
    setAuthReason(reason);
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleStartUnit = (unit: CurriculumUnit) => {
    if (!user) {
      setPendingUnit(unit);
      openAuth(
        `"${unit.titleEn}" interaktif dersine başlamak ve ilerlemeni kaydetmek için giriş yap veya üye ol.`
      );
      return;
    }
    setActiveUnit(unit);
    setView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (signedInRole?: UserRole) => {
    if (pendingUnit) {
      setActiveUnit(pendingUnit);
      setPendingUnit(null);
      setView('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (signedInRole === 'teacher') {
      setView('classes');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateAssignment = (assignment: {
    targetView: AppView;
    targetGrade?: GradeLevel;
    targetUnitKey?: string;
    targetLang?: TrackLang;
  }) => {
    if (assignment.targetGrade) {
      handleGradeChange(assignment.targetGrade);
    }
    if (assignment.targetView === 'lesson' && assignment.targetUnitKey) {
      const unit = getUnitByKey(assignment.targetUnitKey);
      if (unit) {
        handleStartUnit(unit);
        return;
      }
    }
    if (assignment.targetLang === 'en' && assignment.targetView === 'english') {
      navigate('english');
      return;
    }
    if (assignment.targetLang === 'de' && assignment.targetView === 'german') {
      navigate('german');
      return;
    }
    navigate(assignment.targetView);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F6F8] text-[#0F172A]">
      <Header
        currentView={view}
        onNavigate={navigate}
        onOpenAuth={() => openAuth(undefined, 'login')}
        onOpenSignup={() => openAuth(undefined, 'signup')}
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
            onNavigate={navigate}
            onSignedOut={() => navigate('home')}
          />
        )}
        {view === 'school_primary' && (
          <SchoolStagePage
            stage="primary"
            onSelectEnglishGrade={(grade: number) => {
              handleGradeChange(grade as GradeLevel);
              navigate('units');
            }}
          />
        )}
        {view === 'school_middle' && (
          <SchoolStagePage
            stage="middle"
            onSelectEnglishGrade={(grade: number) => {
              handleGradeChange(grade as GradeLevel);
              navigate('units');
            }}
          />
        )}
        {view === 'school_high' && (
          <SchoolStagePage
            stage="high"
            onSelectEnglishGrade={(grade: number) => {
              handleGradeChange(grade as GradeLevel);
              navigate('units');
            }}
          />
        )}
        {view === 'english' && <LanguageCoursePage lang="en" />}
        {view === 'german' && <LanguageCoursePage lang="de" />}
        {view === 'tools' && <ToolsPage />}
        {view === 'grammar' && <GrammarPage />}
        {view === 'business' && <BusinessEnglishPage />}
        {view === 'resources' && <ResourcesPage />}
        {view === 'leaderboard' && <LeaderboardPage />}
        {view === 'classes' && (
          <TeacherClassesPage
            onOpenAuth={openAuth}
            onNavigateAssignment={handleNavigateAssignment}
          />
        )}
        {view === 'about' && <AboutPage section={aboutSection} />}
      </main>

      <Footer onNavigate={navigate} onOpenAbout={handleOpenAbout} />

      <AuthModal
        open={authModalOpen || needsOnboarding}
        initialMode={authMode}
        onboardingMode={needsOnboarding}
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
