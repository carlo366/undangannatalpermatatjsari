import { Routes, Route } from "react-router-dom";
import InvitationPage from "./pages/InvitationPage";
import StatusPage from "./pages/StatusPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InvitationPage />} />
      <Route path="/i/:token" element={<InvitationPage />} />
      <Route path="/:guestSlug" element={<InvitationPage />} />
      <Route
        path="*"
        element={
          <StatusPage
            title="Halaman Tidak Ditemukan"
            message="Halaman yang Anda cari tidak tersedia."
          />
        }
      />
    </Routes>
  );
}
