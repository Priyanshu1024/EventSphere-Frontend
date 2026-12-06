import { Route, Routes, useLocation } from "react-router"
import Footer from "./Components/common/Footer"
import NotFound from "./Pages/NotFound"
import { House } from "lucide-react"
import { Button } from './Components/ui/button'
import HomePage from "./Pages/HomePage"
import { useEffect } from "react"
import Navbar from "./Components/common/Navbar"
import EventDetailsPage from "./Pages/EventDetailsPage"
import { Toaster } from "sonner";
import FavoritesPage from "./Pages/FavoritesPage"
import ExplorePage from "./Pages/ExplorePage"
import ProfilePage from "./Pages/ProfilePage"
import DashboardPage from "./Pages/DashboardPage"
import MyRegistrationsPage from "./Pages/MyRegistrationsPage"
import CreateEventPage from "./Pages/CreateEventPage"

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
