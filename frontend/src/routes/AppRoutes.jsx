import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import GuestRoute from '../components/GuestRoute';

const Landing = lazy(() => import('../pages/Landing'));
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Editor = lazy(() => import('../pages/Editor'));
const BackgroundRemover = lazy(() => import('../pages/BackgroundRemover'));
const ImageResizer = lazy(() => import('../pages/ImageResizer'));
const ImageCompressor = lazy(() => import('../pages/ImageCompressor'));
const Filters = lazy(() => import('../pages/Filters'));
const Converter = lazy(() => import('../pages/Converter'));
const Projects = lazy(() => import('../pages/Projects'));
const Pricing = lazy(() => import('../pages/Pricing'));
const Settings = lazy(() => import('../pages/Settings'));
const CreditHistory = lazy(() => import('../pages/CreditHistory'));
const NotFound = lazy(() => import('../pages/NotFound'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-main-background flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary-purple border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />

        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><Signup /></GuestRoute>} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/editor" element={<ProtectedRoute><Editor /></ProtectedRoute>} />
        <Route path="/background-remover" element={<ProtectedRoute><BackgroundRemover /></ProtectedRoute>} />
        <Route path="/image-resizer" element={<ProtectedRoute><ImageResizer /></ProtectedRoute>} />
        <Route path="/image-compressor" element={<ProtectedRoute><ImageCompressor /></ProtectedRoute>} />
        <Route path="/filters" element={<ProtectedRoute><Filters /></ProtectedRoute>} />
        <Route path="/converter" element={<ProtectedRoute><Converter /></ProtectedRoute>} />
        <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
        <Route path="/credit-history" element={<ProtectedRoute><CreditHistory /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
