import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticleCategoryPage from "./pages/ArticleCategoryPage";
import ArticlePage from "./pages/ArticlePage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoutes";
import CreateArticlePage from "./pages/CreateArticlePage";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/articles" element={<ArticleCategoryPage defaultTag="Actualité" title="Actualité" />} />
        <Route path="/tests" element={<ArticleCategoryPage defaultTag="Test" title="Tests" />} />
        <Route path="/interview" element={<ArticleCategoryPage defaultTag="Interview" title="Interview" />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
        <Route
          path="/editor"
          element={
            <ProtectedRoute roles={['admin', 'editor']}>
              <Articles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/create"
          element={
            <ProtectedRoute roles={['admin', 'editor']}>
              <CreateArticlePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/edit/:id"
          element={
            <ProtectedRoute roles={['admin', 'editor']}>
              <CreateArticlePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-panel"
          element={
            <ProtectedRoute roles={['admin', 'Admin']}>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={['admin', 'editor']}>
              <Dashboard />
            </ProtectedRoute>
          }
        /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
