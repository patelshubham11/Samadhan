import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AnalyticsDashboard from './pages/analytics-dashboard';
import MoodTracking from './pages/mood-tracking';
import Dashboard from './pages/dashboard';
import AIChatbot from './pages/ai-chatbot';
import CommunityForum from './pages/community-forum';
import WellnessTools from './pages/wellness-tools';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIChatbot />} />
        <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
        <Route path="/mood-tracking" element={<MoodTracking />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ai-chatbot" element={<AIChatbot />} />
        <Route path="/community-forum" element={<CommunityForum />} />
        <Route path="/wellness-tools" element={<WellnessTools />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;



