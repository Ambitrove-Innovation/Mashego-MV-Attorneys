import { createBrowserRouter } from "react-router-dom";
import LandingPage from "@/features/landing/pages/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "*",
    element: (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-6 text-center">
        <div>
          <h1 className="text-6xl font-clash mb-4">404</h1>
          <p className="text-xl text-gray-400 mb-8">Case not found. The page you are looking for does not exist.</p>
          <a href="/" className="bg-brand-gold text-black px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform inline-block">
            Return to Safety
          </a>
        </div>
      </div>
    ),
  },
]);
