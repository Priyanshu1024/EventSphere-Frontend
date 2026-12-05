import api from "@/lib/axios";
import {
  Bookmark,
  Building2,
  Calendar,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Badge } from "../Components/ui/badge"
import { format } from "date-fns";
import { useSelector } from "react-redux";
import { Button } from "@/Components/ui/button";

export default function ProfilePage() {

  const [profileData, setProfileData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    hasMore: false,
  });
  const [registrations, setRegistrations] = useState([]);
  const [tab , setTab] = useState("hosted")
  const bookMarks = useSelector((state) => state.favourites.items);

  async function getProfileData() {
    try {
      const { data } = await api.get("/api/dummy/auth/me");
      setProfileData(data)
      setIsLoading(false)
    } catch (error) {
      console.log(error);
    }
  }

  async function getEvents() {
    try {
      const { data, pagination } = await api.get("/api/dummy/events");
      setEvents(data);
      setPagination(pagination);
    } catch (error) { }
  }

  async function getRegistrations() {
    try {
      const { data } = await api.get("/api/dummy/registrations/my");
      setRegistrations(data);
    } catch (error) { }
  }

  useEffect(() => {
    getProfileData();
    getEvents();
    getRegistrations();
  }, [])



  if (isLoading || !profileData) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
        <div className="h-64 bg-stone-200/70 rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="h-32 bg-stone-200/70 rounded-2xl" />
          <div className="h-32 bg-stone-200/70 rounded-2xl" />
          <div className="h-32 bg-stone-200/70 rounded-2xl" />
          <div className="h-32 bg-stone-200/70 rounded-2xl" />
        </div>
      </div>
    );
  }

  const {
    name,
    email,
    avatar,
    city,
    bio,
    createdAt,
    organization,
    organizerRating,
    _id,
    phone,
    role,
    totalOrganizerReviews,
  } = profileData;


    const tabButtons = [
    {
      id: "hosted",
      title: "Hosted Gatherings",
      total: pagination.total,
      Icon: Calendar,
    },
    {
      id: "bookMarks",
      title: "Saved Collections",
      total: bookMarks.length,
      Icon: Bookmark,
    },
    {
      id: "ticket",
      title: "Tickets & Passes",
      total: registrations.length,
      Icon: Ticket,
    },
    {
      id: "edit",
      title: "Edit Profile",
      Icon: Pencil,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 pb-28">
      {/* Profile Hero Header Card */}
      <section className="relative bg-white rounded-3xl border border-[#EBE8DF] overflow-hidden shadow-subtle">
        {/* Decorative Editorial Banner */}
        <div className="h-44 sm:h-52 bg-linear-to-r from-stone-900 via-[#262522] to-[#E65100]/90 relative overflow-hidden">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FAF9F5_1px,transparent_1px)] bg-size-[16px_16px]" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[11px] font-medium border border-white/15 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Verified Profile
            </span>
          </div>
        </div>

        {/* Profile Details Container */}
        <div className="px-6 sm:px-10 pb-8 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-16 sm:-mt-20">
            {/* Avatar & Identifiers */}
            <div className="flex flex-col lg:flex-row items-start sm:items-end gap-5">
              <div className="relative">
                <img
                  src={avatar}
                  alt={name}
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border-4 border-white shadow-float bg-[#FAF9F5]"
                />
                <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white ring-2 ring-emerald-400/20" />
              </div>

              <div className="space-y-1.5 pb-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111] tracking-tight">
                    {name}
                  </h1>
                  <Badge
                    className={"select-none"}
                    variant={role === "admin" ? "amber" : "forest"}
                  >
                    {role === "admin" ? (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5 mr-2" /> Admin
                        Moderator
                      </>
                    ) : (
                      "Community Organizer"
                    )}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-xs text-stone-500 flex-wrap">
                  <span className="flex items-center gap-1 text-stone-700 font-medium">
                    <Building2 className="w-3.5 h-3.5 text-stone-500 shrink-0" /> {organization}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" /> {city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" /> Member since {format(new Date(createdAt), "LLL yyyy")}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 border border-[#DDD9CE] bg-white hover:bg-stone-50 text-stone-700"
              >
                <Share2 className="w-3.5 h-3.5 text-stone-500" />
                <span>Share</span>
              </button>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Bio Section */}
          <div className="mt-6 pt-6 border-t border-[#F2EFE8] max-w-3xl">
            <p className="text-sm text-stone-700 leading-relaxed font-normal">
              {bio}
            </p>

            <div className="mt-4 flex items-center gap-6 text-xs text-stone-500 flex-wrap">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span className="font-mono">{email}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span>{phone}</span>
              </span>
              <span className="flex items-center gap-1 text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                <span>{organizerRating} Organizer Rating</span>
                <span className="text-stone-400 font-normal">({totalOrganizerReviews} reviews)</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#E65100] flex items-center justify-center shrink-0 border border-orange-100">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">{pagination.total}</p>
            <p className="text-xs text-stone-500 font-medium">
              Gatherings Hosted
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-100">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">{bookMarks.length}</p>
            <p className="text-xs text-stone-500 font-medium">
              Saved Bookmarks
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
            <Ticket className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">3</p>
            <p className="text-xs text-stone-500 font-medium">Digital Passes</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">100%</p>
            <p className="text-xs text-stone-500 font-medium">
              Verified Profile
            </p>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#EBE8DF] pb-2 overflow-x-auto no-scrollbar">
             {tabButtons.map(({ id, Icon, title, total }) => (
            <button
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-xs ${
                id === tab
                  ? "bg-stone-900 text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{title}</span>
              {total && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-200 text-stone-700 ${id === tab ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`}
                >
                  {total}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content: Hosted Gatherings */}
        {tab === "hosted" && <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-stone-900">
                Gatherings Curated by Rohit Verma
              </h3>
              <p className="text-xs text-stone-500">
                Exclusive conclaves, conferences, and intimate showcases.
              </p>
            </div>

            <Link to="/create-event">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Host New Event</span>
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Card 1 */}
            <Link
              to="/events/next-gen-react-summit"
              className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
                    alt="Next-Gen React & Server Components Summit"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
                      Technology & AI
                    </span>
                    <button
                      type="button"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center text-stone-700"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>Sat, Nov 15, 2026</span>
                    <span className="text-stone-300 font-normal">•</span>
                    <span className="text-stone-500 font-normal truncate">
                      Bengaluru
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
                    Next-Gen React & Server Components Summit
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
                <span className="capitalize text-stone-500 font-medium">
                  In-Person
                </span>
                <span className="text-sm font-bold text-stone-900">₹1,499</span>
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              to="/events/acoustic-sunset-indie-showcase"
              className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
                    alt="Acoustic Sunset Indie Showcase"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
                      Live Music
                    </span>
                    <button
                      type="button"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center text-stone-700"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>Fri, Nov 22, 2026</span>
                    <span className="text-stone-300 font-normal">•</span>
                    <span className="text-stone-500 font-normal truncate">
                      Mumbai
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
                    Acoustic Sunset Indie Showcase
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
                <span className="capitalize text-stone-500 font-medium">
                  In-Person
                </span>
                <span className="text-sm font-bold text-stone-900">₹799</span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              to="/events/founders-angel-pitch-conclave"
              className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80"
                    alt="Founders & Angel Pitch Conclave"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
                      Startups & VC
                    </span>
                    <button
                      type="button"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center text-stone-700"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>Sat, Dec 05, 2026</span>
                    <span className="text-stone-300 font-normal">•</span>
                    <span className="text-stone-500 font-normal truncate">
                      Delhi NCR
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
                    Founders & Angel Pitch Conclave
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
                <span className="capitalize text-stone-500 font-medium">
                  Hybrid
                </span>
                <span className="text-sm font-bold text-stone-900">Free</span>
              </div>
            </Link>
          </div>
        </div>}


        {tab === "bookmark" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-stone-900">
                Saved Bookmarks
              </h3>
              <p className="text-xs text-stone-500">
                Curated events bookmarked to revisit or reserve later.
              </p>
            </div>

            {bookMarks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {bookMarks.map((e) => (
                  <EventCard key={e.id || e._id} event={e} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-[#EBE8DF] p-12 text-center max-w-lg mx-auto space-y-4 shadow-subtle">
                <div className="w-14 h-14 bg-orange-50 text-[#E65100] rounded-2xl flex items-center justify-center mx-auto border border-orange-100">
                  <Bookmark className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-base text-stone-900">
                    No saved gatherings
                  </h4>
                  <p className="text-xs text-stone-500">
                    Bookmark summits, acoustic sessions, and hackathons across
                    India to view them here.
                  </p>
                </div>
                <Link to="/explore">
                  <Button variant="primary" size="sm">
                    Discover Gatherings
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}


        
      </section>
    </div>
  );
}