import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProgrammaticSEO from '@/pages/ProgrammaticSEO';
import AIAutomation from '@/pages/AIAutomation';
import Top100Questions from '@/pages/Top100Questions';
import BlogEcommerceAIAutomation from '@/pages/BlogEcommerceAIAutomation';
import BlogDigitalCommerceStrategy from '@/pages/BlogDigitalCommerceStrategy';
import BlogTechTrendsEnterpriseAI from '@/pages/BlogTechTrendsEnterpriseAI';
import AuthorSufiKhanSulaiman from '@/pages/AuthorSufiKhanSulaiman';
import Insights from '@/pages/Insights';
import InsightArticle from '@/pages/InsightArticle';
import { helpArticles } from '@/lib/helpArticles';
import { pagePath, toSlug } from '@/lib/slugs';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      {/* Canonical lowercase, hyphenated routes for every registered page */}
      {Object.entries(Pages).map(([name, Page]) => {
        const slug = pagePath(name);
        if (!slug) return null;
        return (
          <Route
            key={`slug-${name}`}
            path={`/${slug}`}
            element={
              <LayoutWrapper currentPageName={name}>
                <Page />
              </LayoutWrapper>
            }
          />
        );
      })}
      {/* Legacy flat slugs (/blog-agentic-ai-architecture) permanently redirect to the
          canonical nested path (/blog/agentic-ai-architecture) instead of 404ing. */}
      {(() => {
        const canonicalPaths = new Set(Object.keys(Pages).map((name) => pagePath(name)));
        return Object.keys(Pages).map((name) => {
          const flat = toSlug(name);
          const canonical = pagePath(name);
          if (!flat || flat === canonical || canonicalPaths.has(flat)) return null;
          return (
            <Route
              key={`legacy-${name}`}
              path={`/${flat}`}
              element={<Navigate to={`/${canonical}`} replace />}
            />
          );
        });
      })()}
      <Route path="/ai-automation" element={
        <LayoutWrapper currentPageName="AIAutomation">
          <AIAutomation />
        </LayoutWrapper>
      } />
      <Route path="/top-100-questions" element={
        <LayoutWrapper currentPageName="Top100Questions">
          <Top100Questions />
        </LayoutWrapper>
      } />
      <Route path="/BlogEcommerceAIAutomation" element={
        <LayoutWrapper currentPageName="BlogEcommerceAIAutomation">
          <BlogEcommerceAIAutomation />
        </LayoutWrapper>
      } />
      <Route path="/BlogDigitalCommerceStrategy" element={
        <LayoutWrapper currentPageName="BlogDigitalCommerceStrategy">
          <BlogDigitalCommerceStrategy />
        </LayoutWrapper>
      } />
      <Route path="/BlogTechTrendsEnterpriseAI" element={
        <LayoutWrapper currentPageName="BlogTechTrendsEnterpriseAI">
          <BlogTechTrendsEnterpriseAI />
        </LayoutWrapper>
      } />
      <Route path="/blog/ecommerce-ai-automation" element={
        <LayoutWrapper currentPageName="BlogEcommerceAIAutomation">
          <BlogEcommerceAIAutomation />
        </LayoutWrapper>
      } />
      <Route path="/blog/digital-commerce-strategy" element={
        <LayoutWrapper currentPageName="BlogDigitalCommerceStrategy">
          <BlogDigitalCommerceStrategy />
        </LayoutWrapper>
      } />
      <Route path="/blog/tech-trends-enterprise-ai" element={
        <LayoutWrapper currentPageName="BlogTechTrendsEnterpriseAI">
          <BlogTechTrendsEnterpriseAI />
        </LayoutWrapper>
      } />
      <Route path="/author/sufi-khan-sulaiman" element={
        <LayoutWrapper currentPageName="AuthorSufiKhanSulaiman">
          <AuthorSufiKhanSulaiman />
        </LayoutWrapper>
      } />
      <Route path="/ai-for/:industry/in/:location" element={
        <LayoutWrapper currentPageName="ProgrammaticSEO">
          <ProgrammaticSEO />
        </LayoutWrapper>
      } />
      <Route path="/insights" element={
        <LayoutWrapper currentPageName="Insights">
          <Insights />
        </LayoutWrapper>
      } />
      <Route path="/insights/:slug" element={
        <LayoutWrapper currentPageName="Insights">
          <InsightArticle />
        </LayoutWrapper>
      } />
      {helpArticles.map(({ slug, pageName, Page }) => (
        <Route
          key={slug}
          path={`/help/${slug}`}
          element={
            <LayoutWrapper currentPageName={pageName}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/Newsroom" element={<Navigate to="/MediaNewsroom" replace />} />
      <Route path="/NewsletterSignups" element={<Navigate to="/NewsletterSubscribers" replace />} />
      <Route path="*" element={
        <LayoutWrapper currentPageName="PageNotFound">
          <PageNotFound />
        </LayoutWrapper>
      } />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <VisualEditAgent />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App