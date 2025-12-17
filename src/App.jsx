import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CourseProvider } from "./context/CourseContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import DashboardPage from "./pages/DashboardPage";
import LessonPlayer from "./pages/LessonPlayer";
import "./index.css";

function App() {
  return (
    <CourseProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Routes>
            <Route
              path="/lesson/:courseId/:lessonId"
              element={<LessonPlayer />}
            />
            <Route
              path="*"
              element={
                <>
                  <Header />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/courses" element={<CoursesPage />} />
                      <Route
                        path="/course/:id"
                        element={<CourseDetailPage />}
                      />
                      <Route path="/dashboard" element={<DashboardPage />} />
                    </Routes>
                  </main>
                  <Footer />
                </>
              }
            />
          </Routes>
        </div>
      </Router>
    </CourseProvider>
  );
}

export default App;
