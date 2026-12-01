import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/hooks/useAuth";

import { AdminRedirect } from "@/components/AdminRedirect";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { usePageTracking } from "@/hooks/usePageTracking";
import { PWAAutoInstaller } from "@/components/PWAAutoInstaller";
import { PWAUpdatePrompt } from "@/components/PWAUpdatePrompt";
import { AuthRecoveryRedirect } from "@/components/AuthRecoveryRedirect";
import Landing from "./pages/Landing";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Department from "./pages/Department";
import DepartmentBySlug from "./pages/DepartmentBySlug";
import CreateDepartment from "./pages/CreateDepartment";
import JoinDepartment from "./pages/JoinDepartment";
import JoinCoordinator from "./pages/JoinCoordinator";
import MySchedules from "./pages/MySchedules";
import Security from "./pages/Security";
import Admin from "./pages/Admin";
import WhatsAppLogs from "./pages/WhatsAppLogs";
import AdminChurches from "./pages/AdminChurches";
import AdminVolunteers from "./pages/AdminVolunteers";
import HealthCheck from "./pages/admin/HealthCheck";
import Churches from "./pages/Churches";
import ChurchDetail from "./pages/ChurchDetail";
import ChurchSetup from "./pages/ChurchSetup";
import ChurchPublic from "./pages/ChurchPublic";
import JoinChurch from "./pages/JoinChurch";
import ChurchJoinHub from "./pages/ChurchJoinHub";
import Tutorial from "./pages/Tutorial";
import WorshipScheduleGuide from "./pages/WorshipScheduleGuide";
import CompleteProfile from "./pages/CompleteProfile";
import NotFound from "./pages/NotFound";

import ConfirmSchedule from "./pages/ConfirmSchedule";
import Apoiar from "./pages/Apoiar";
import Privacidade from "./pages/Privacidade";
import MeusDados from "./pages/MeusDados";
import ConsentimentoResponsavel from "./pages/ConsentimentoResponsavel";
import OAuthConsent from "./pages/OAuthConsent";
import KidsLanding from "./pages/kids/KidsLanding";
import KidsAdmin from "./pages/kids/KidsAdmin";
import KidsJoin from "./pages/kids/KidsJoin";
import KidsCheckin from "./pages/kids/KidsCheckin";
import KidsDashboard from "./pages/kids/KidsDashboard";
import KidsInclusionAssistant from "./pages/kids/KidsInclusionAssistant";
import KidsFamilyFeed from "./pages/kids/KidsFamilyFeed";
import KidsReports from "./pages/kids/KidsReports";
import KidsTeacherJoin from "./pages/kids/KidsTeacherJoin";
import ProfileSelector from "./pages/kids/ProfileSelector";
import KidsChildLogin from "./pages/kids/KidsChildLogin";
import KidsChildHome from "./pages/kids/KidsChildHome";
import ParentLayout from "./pages/kids/parent/ParentLayout";
import ParentHome from "./pages/kids/parent/ParentHome";
import ParentChildren from "./pages/kids/parent/ParentChildren";
import ParentAgenda from "./pages/kids/parent/ParentAgenda";
import ParentPrayer from "./pages/kids/parent/ParentPrayer";
import ParentProfile from "./pages/kids/parent/ParentProfile";
import ChooseApp from "./pages/ChooseApp";
import AuthorizeMinor from "./pages/AuthorizeMinor";
import { AgeGate } from "./components/AgeGate";
import { WhatsAppConsentPrompt } from "./components/WhatsAppConsentPrompt";
import { ShutdownNoticeDialog } from "./components/ShutdownNoticeDialog";
import { ShutdownScreen } from "./components/ShutdownScreen";
import { isShutdown } from "./lib/shutdown";

const queryClient = new QueryClient();

const PageTracker = ({ children }: { children: React.ReactNode }) => {
  usePageTracking();
  return <>{children}</>;
};

// App component - main entry point
const App = () => {
  const [shutdown, setShutdown] = useState<boolean>(() => isShutdown());

  useEffect(() => {
    if (shutdown) return;
    const timer = window.setInterval(() => {
      if (isShutdown()) setShutdown(true);
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [shutdown]);

  if (shutdown) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <ShutdownScreen />
        </TooltipProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <ShutdownNoticeDialog />
            <PWAAutoInstaller />
            <PWAUpdatePrompt />
            <BrowserRouter>
              <AuthRecoveryRedirect />
              <PageTracker>
                <AdminRedirect>
                  <AgeGate>
                  <WhatsAppConsentPrompt />
                  <Routes>
                  {/* Public marketing page */}
                  <Route path="/" element={<Landing />} />
                  
                  {/* Admin area - restricted to leviescalas@gmail.com */}
                  <Route path="/admin-login" element={<Navigate to="/auth?forceLogin=true" replace />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/admin/health" element={<HealthCheck />} />
                  <Route path="/admin/whatsapp-logs" element={<WhatsAppLogs />} />
                  <Route path="/admin/igrejas" element={<AdminChurches />} />
                  <Route path="/admin/voluntarios" element={<AdminVolunteers />} />
                  
                  {/* Redirects from old login routes */}
                  <Route path="/login" element={<Navigate to="/auth?forceLogin=true" replace />} />
                  <Route path="/entrar" element={<Navigate to="/auth?forceLogin=true" replace />} />
                  
                  {/* Church access - updated 2023-12-23 */}
                  <Route path="/acessar" element={<Navigate to="/auth" replace />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/join" element={<JoinChurch />} />
                  <Route path="/igreja/join/:code" element={<ChurchJoinHub />} />
                  <Route path="/join/:inviteCode" element={<JoinDepartment />} />
                  <Route path="/join-coordinator/:code" element={<JoinCoordinator />} />
                  <Route path="/confirm/:token" element={<ConfirmSchedule />} />
                  <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
                  <Route path="/privacidade" element={<Privacidade />} />
                  <Route path="/privacidade/meus-dados" element={<MeusDados />} />
                  <Route path="/consentimento-responsavel" element={<ConsentimentoResponsavel />} />
                  <Route path="/tutorial" element={<Tutorial />} />
                  <Route path="/recursos/modelos-escala-louvor" element={<WorshipScheduleGuide />} />
                  <Route path="/complete-profile" element={
                    <ProtectedRoute>
                      <CompleteProfile />
                    </ProtectedRoute>
                  } />

                  {/* Protected routes - wrapped with ProtectedRoute to centralize auth checks */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/departamento/:slug" element={
                    <ProtectedRoute>
                      <DepartmentBySlug />
                    </ProtectedRoute>
                  } />
                  <Route path="/departments/:id" element={
                    <ProtectedRoute>
                      <Department />
                    </ProtectedRoute>
                  } />
                  <Route path="/departments/new" element={
                    <ProtectedRoute>
                      <CreateDepartment />
                    </ProtectedRoute>
                  } />
                  <Route path="/novo-departamento" element={<Navigate to="/departments/new" replace />} />
                  <Route path="/my-schedules" element={
                    <ProtectedRoute>
                      <MySchedules />
                    </ProtectedRoute>
                  } />
                  <Route path="/security" element={
                    <ProtectedRoute>
                      <Security />
                    </ProtectedRoute>
                  } />
                  <Route path="/payment" element={<Navigate to="/apoiar" replace />} />
                  <Route path="/apoio" element={<Navigate to="/apoiar" replace />} />
                  <Route path="/apoiar" element={<Apoiar />} />
                  <Route path="/payment-success" element={<Navigate to="/apoiar?status=success" replace />} />
                  
                  {/* Church management - protected routes */}
                  <Route path="/churches" element={
                    <ProtectedRoute>
                      <Churches />
                    </ProtectedRoute>
                  } />
                  <Route path="/churches/:id" element={
                    <ProtectedRoute>
                      <ChurchDetail />
                    </ProtectedRoute>
                  } />
                  <Route path="/church-setup" element={<ChurchSetup />} />

                  {/* LeviKids module — Portal Kids */}
                  <Route path="/kids" element={<ProfileSelector />} />
                  <Route path="/kids/hub" element={<KidsLanding />} />
                  <Route path="/kids/child/login" element={<KidsChildLogin />} />
                  <Route path="/kids/child" element={<KidsChildHome />} />
                  <Route path="/kids/join/:token" element={<KidsJoin />} />
                  <Route path="/kids/teacher-join/:token" element={<KidsTeacherJoin />} />
                  <Route path="/kids/checkin" element={<ProtectedRoute><KidsCheckin /></ProtectedRoute>} />
                  <Route path="/kids/dashboard" element={<ProtectedRoute><KidsDashboard /></ProtectedRoute>} />
                  <Route path="/kids/admin" element={<ProtectedRoute><KidsAdmin /></ProtectedRoute>} />
                  <Route path="/kids/inclusao" element={<ProtectedRoute><KidsInclusionAssistant /></ProtectedRoute>} />
                  <Route path="/kids/mensagens" element={<ProtectedRoute><KidsFamilyFeed /></ProtectedRoute>} />
                  <Route path="/kids/relatorios" element={<ProtectedRoute><KidsReports /></ProtectedRoute>} />
                  <Route path="/kids/parent" element={<ParentLayout />}>
                    <Route index element={<ParentHome />} />
                    <Route path="filhos" element={<ParentChildren />} />
                    <Route path="agenda" element={<ParentAgenda />} />
                    <Route path="oracao" element={<ParentPrayer />} />
                    <Route path="perfil" element={<ParentProfile />} />
                  </Route>
                  <Route path="/escolher-app" element={<ProtectedRoute><ChooseApp /></ProtectedRoute>} />
                  <Route path="/authorize-minor" element={<ProtectedRoute><AuthorizeMinor /></ProtectedRoute>} />


                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                  </Routes>
                  </AgeGate>
                </AdminRedirect>
              </PageTracker>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default App;