import { Route, Routes, useLocation } from "react-router"
import Footer from "./components/common/Footer"
import NotFound from "./pages/NotFound"
import { House } from "lucide-react"
import { Button } from './components/ui/button'
import HomePage from "./pages/HomePage"
import { useEffect } from "react"
import Navbar from "./components/common/Navbar"
import EventDetailsPage from "./pages/EventDetailsPage"
import { Toaster } from "sonner";
import FavoritesPage from "./pages/FavoritesPage"
import ExplorePage from "./pages/ExplorePage"
import ProfilePage from "./pages/ProfilePage"
import DashboardPage from "./pages/DashboardPage"
import MyRegistrationsPage from "./pages/MyRegistrationsPage"
import CreateEventPage from "./pages/CreateEventPage"

function ScrollToTop(){
  const {pathname} = useLocation()
  useEffect(() => {
    window.scrollTo({top : 0})
  }, [pathname])
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events/:slug" element={<EventDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage/>}/>
          <Route path="/explore" element={<ExplorePage/>}/>
          <Route path="/profile" element={<ProfilePage/>}/>
          <Route path="/dashboard" element={<DashboardPage/>}/>
          <Route path="/my-registrations" element={<MyRegistrationsPage/>}/>
          <Route path="/create-event" element={<CreateEventPage/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <Toaster
        richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8DF",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
}

export default App
