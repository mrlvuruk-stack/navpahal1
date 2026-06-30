"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Lock, LayoutDashboard, Users, MessageSquare, Calendar, BarChart3, PlusCircle, CheckCircle, XCircle, Trash2, ShieldAlert, BookOpen, Edit, Image as ImageIcon, FileText
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // State for database data
  const [applications, setApplications] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Event Form State
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    eventType: "Workshop",
    eventDate: "",
    startTime: "",
    endTime: "",
    venue: "",
    city: "",
    organizer: "NavPahal Outreach Team",
    maxParticipants: 100
  });
  const [eventSuccess, setEventSuccess] = useState("");
  const [isEditingEvent, setIsEditingEvent] = useState(false);
  const [editingEventId, setEditingEventId] = useState("");

  // Manage Stats Form State
  const [statValues, setStatValues] = useState<{ [key: string]: number }>({});
  const [statsSuccess, setStatsSuccess] = useState("");

  // Blog CMS States
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [blogForm, setBlogForm] = useState({
    title: "",
    category: "Editorials",
    excerpt: "",
    content: "",
    featuredImage: "/images/logo.png",
    status: "Draft",
    authorId: "usr-admin"
  });
  const [blogSuccess, setBlogSuccess] = useState("");
  const [isEditingBlog, setIsEditingBlog] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState("");

  // Gallery Management States
  const [gallery, setGallery] = useState<any[]>([]);
  const [galleryForm, setGalleryForm] = useState({
    title: "",
    category: "Workshops",
    desc: "",
    image: ""
  });
  const [gallerySuccess, setGallerySuccess] = useState("");

  // Safety Resources States
  const [resources, setResources] = useState<any[]>([]);
  const [resourceForm, setResourceForm] = useState({
    title: "",
    category: "First Aid",
    fileSize: "1.0 MB",
    desc: ""
  });
  const [resourceSuccess, setResourceSuccess] = useState("");

  useEffect(() => {
    // Check if authenticated
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.authenticated) {
          setIsAuthenticated(true);
        } else {
          router.push("/admin/login");
        }
      })
      .catch(() => {
        router.push("/admin/login");
      });
  }, [router]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [resApps, resInq, resEvents, resReg, resStats, resBlog, resGallery, resResources] = await Promise.all([
        fetch("/api/volunteer"),
        fetch("/api/contact"),
        fetch("/api/events"),
        fetch("/api/events/register"),
        fetch("/api/stats"),
        fetch("/api/blog"),
        fetch("/api/gallery"),
        fetch("/api/resources")
      ]);

      const [appsData, inqData, eventsData, regData, statsData, blogData, galleryData, resourcesData] = await Promise.all([
        resApps.json(),
        resInq.json(),
        resEvents.json(),
        resReg.json(),
        resStats.json(),
        resBlog.json(),
        resGallery.json(),
        resResources.json()
      ]);

      setApplications(appsData.data || []);
      setInquiries(inqData.data || []);
      setEvents(eventsData.data || []);
      setRegistrations(regData.data || []);
      setStats(statsData.data || []);
      setBlogPosts(blogData.data || []);
      setGallery(galleryData.data || []);
      setResources(resourcesData.data || []);

      // Populate stat values
      const initialStats: { [key: string]: number } = {};
      (statsData.data || []).forEach((s: any) => {
        initialStats[s.id] = s.value;
      });
      setStatValues(initialStats);
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch (error) {
      console.error("Logout API failed", error);
    }
    router.push("/admin/login");
  };

  const handleApproveApp = async (id: string) => {
    try {
      const res = await fetch(`/api/volunteer/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Approved" })
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData(); // Refresh data
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRejectApp = async (id: string) => {
    try {
      const res = await fetch(`/api/volunteer/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Rejected" })
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteApp = async (id: string) => {
    if (!confirm("Are you sure you want to delete this application?")) return;
    try {
      const res = await fetch(`/api/volunteer/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleInquiryAction = async (id: string, status: "Read" | "Resolved") => {
    try {
      await fetch("/api/contact", {
        method: "POST", // Simple mock endpoint mapping
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "updateStatus", id, status })
      });
      fetchDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = eventForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...eventForm, slug })
      });
      const data = await res.json();
      if (data.success) {
        setEventSuccess("Event created successfully!");
        setEventForm({
          title: "",
          description: "",
          eventType: "Workshop",
          eventDate: "",
          startTime: "",
          endTime: "",
          venue: "",
          city: "",
          organizer: "NavPahal Outreach Team",
          maxParticipants: 100
        });
        fetchDashboardData();
        setTimeout(() => setEventSuccess(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditEventClick = (evt: any) => {
    setEventForm({
      title: evt.title,
      description: evt.description || "",
      eventType: evt.eventType || "Workshop",
      eventDate: evt.eventDate || "",
      startTime: evt.startTime || "",
      endTime: evt.endTime || "",
      venue: evt.venue || "",
      city: evt.city || "",
      organizer: evt.organizer || "NavPahal Outreach Team",
      maxParticipants: evt.maxParticipants || 100
    });
    setEditingEventId(evt.id);
    setIsEditingEvent(true);
  };

  const handleCancelEditEvent = () => {
    setEventForm({
      title: "",
      description: "",
      eventType: "Workshop",
      eventDate: "",
      startTime: "",
      endTime: "",
      venue: "",
      city: "",
      organizer: "NavPahal Outreach Team",
      maxParticipants: 100
    });
    setIsEditingEvent(false);
    setEditingEventId("");
  };

  const handleUpdateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = eventForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    try {
      const res = await fetch(`/api/events/${editingEventId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...eventForm, slug })
      });
      const data = await res.json();
      if (data.success) {
        setEventSuccess("Event updated successfully!");
        setEventForm({
          title: "",
          description: "",
          eventType: "Workshop",
          eventDate: "",
          startTime: "",
          endTime: "",
          venue: "",
          city: "",
          organizer: "NavPahal Outreach Team",
          maxParticipants: 100
        });
        setIsEditingEvent(false);
        setEditingEventId("");
        fetchDashboardData();
        setTimeout(() => setEventSuccess(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    try {
      const res = await fetch(`/api/events/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateStats = async (e: React.FormEvent) => {
    e.preventDefault();
    const formattedStats = Object.keys(statValues).map((id) => ({
      id,
      value: Number(statValues[id])
    }));

    try {
      const res = await fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stats: formattedStats })
      });
      const data = await res.json();
      if (data.success) {
        setStatsSuccess("Statistics updated successfully!");
        fetchDashboardData();
        setTimeout(() => setStatsSuccess(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...blogForm, slug })
      });
      const data = await res.json();
      if (data.success) {
        setBlogSuccess("Blog post created successfully!");
        setBlogForm({
          title: "",
          category: "Editorials",
          excerpt: "",
          content: "",
          featuredImage: "/images/logo.png",
          status: "Draft",
          authorId: "usr-admin"
        });
        fetchDashboardData();
        setTimeout(() => setBlogSuccess(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditBlogClick = (post: any) => {
    setBlogForm({
      title: post.title,
      category: post.category || "Editorials",
      excerpt: post.excerpt || "",
      content: post.content || "",
      featuredImage: post.featuredImage || "/images/logo.png",
      status: post.status || "Draft",
      authorId: post.authorId || "usr-admin"
    });
    setEditingBlogId(post.id);
    setIsEditingBlog(true);
  };

  const handleUpdateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    try {
      const res = await fetch(`/api/blog/${editingBlogId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...blogForm, slug })
      });
      const data = await res.json();
      if (data.success) {
        setBlogSuccess("Blog post updated successfully!");
        setBlogForm({
          title: "",
          category: "Editorials",
          excerpt: "",
          content: "",
          featuredImage: "/images/logo.png",
          status: "Draft",
          authorId: "usr-admin"
        });
        setIsEditingBlog(false);
        setEditingBlogId("");
        fetchDashboardData();
        setTimeout(() => setBlogSuccess(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await fetch(`/api/blog/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancelEditBlog = () => {
    setBlogForm({
      title: "",
      category: "Editorials",
      excerpt: "",
      content: "",
      featuredImage: "/images/logo.png",
      status: "Draft",
      authorId: "usr-admin"
    });
    setIsEditingBlog(false);
    setEditingBlogId("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please upload an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setGalleryForm((prev) => ({
        ...prev,
        image: reader.result as string
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleCreateGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.image) {
      alert("Please upload or select a photo first.");
      return;
    }
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(galleryForm)
      });
      const data = await res.json();
      if (data.success) {
        setGallerySuccess("Photo added to gallery successfully!");
        setGalleryForm({
          title: "",
          category: "Workshops",
          desc: "",
          image: ""
        });
        fetchDashboardData();
        setTimeout(() => setGallerySuccess(""), 4000);
      } else {
        alert("Failed to add photo: " + data.error);
      }
    } catch (err) {
      console.error("Create gallery item error:", err);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this photo from the public gallery?")) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      } else {
        alert("Failed to delete photo: " + data.error);
      }
    } catch (err) {
      console.error("Delete gallery item error:", err);
    }
  };

  const handleCreateResource = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resourceForm)
      });
      const data = await res.json();
      if (data.success) {
        setResourceSuccess("Resource created successfully!");
        setResourceForm({
          title: "",
          category: "First Aid",
          fileSize: "1.0 MB",
          desc: ""
        });
        fetchDashboardData();
        setTimeout(() => setResourceSuccess(""), 4000);
      } else {
        alert("Failed to create resource: " + data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteResource = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resource?")) return;
    try {
      const res = await fetch(`/api/resources/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      } else {
        alert("Failed to delete resource: " + data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-450 dark:bg-slate-950">
        <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent animate-spin mb-4" />
        <span className="ml-3">Verifying credentials...</span>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans text-brand-dark">
      
      {/* Sidebar navigation */}
      <aside className="w-full lg:w-72 bg-brand-dark text-slate-350 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center text-white">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <span className="font-heading font-bold text-base text-white">NavPahal Admin</span>
              <span className="block text-[8px] uppercase tracking-widest text-slate-450 font-semibold -mt-0.5">Control Panel</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="text-xs text-slate-400 hover:text-white hover:underline transition-colors"
          >
            Logout
          </button>
        </div>

        <nav className="flex-grow p-4 space-y-1">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "overview" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("applications")}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "applications" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <div className="flex items-center space-x-3">
              <Users className="w-4 h-4" />
              <span>Applications</span>
            </div>
            {applications.filter(a => a.status === "Pending").length > 0 && (
              <span className="bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {applications.filter(a => a.status === "Pending").length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("inquiries")}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "inquiries" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <div className="flex items-center space-x-3">
              <MessageSquare className="w-4 h-4" />
              <span>Inquiries</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("events")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "events" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Manage Events</span>
          </button>

          <button
            onClick={() => setActiveTab("stats")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "stats" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Manage Stats</span>
          </button>

          <button
            onClick={() => setActiveTab("blog")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "blog" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Manage Blog</span>
          </button>

          <button
            onClick={() => setActiveTab("gallery")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "gallery" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Manage Gallery</span>
          </button>

          <button
            onClick={() => setActiveTab("resources")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "resources" ? "bg-brand-blue text-white" : "hover:bg-slate-800/60 hover:text-white text-slate-300"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Manage Resources</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800 text-[10px] text-slate-500">
          NavPahal System v1.0.0
        </div>
      </aside>

      {/* Main dashboard content area */}
      <section className="flex-grow p-6 lg:p-10 overflow-y-auto max-h-screen">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-bold text-3xl text-brand-dark">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Control
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Live updates to database metrics, scheduled campaigns, and active submissions.
            </p>
          </div>
          
          <button 
            onClick={fetchDashboardData}
            className="self-start px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            Refresh Data
          </button>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-8 h-8 rounded-full border-2 border-brand-blue border-t-transparent animate-spin mb-4" />
            <span>Loading dashboard data...</span>
          </div>
        ) : (
          <>
            {/* Overview Tab Content */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Stats Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-6">
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Volunteers Registered</span>
                    <span className="text-3xl font-heading font-bold text-brand-dark block">{stats.find(s => s.id === "stat-3")?.value || 0}</span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Pending Applications</span>
                    <span className="text-3xl font-heading font-bold text-brand-orange block">
                      {applications.filter(a => a.status === "Pending").length}
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Upcoming Events</span>
                    <span className="text-3xl font-heading font-bold text-brand-blue block">
                      {events.filter(e => e.status === "Upcoming").length}
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Contact Inquiries</span>
                    <span className="text-3xl font-heading font-bold text-brand-green block">{inquiries.length}</span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Blog Posts</span>
                    <span className="text-3xl font-heading font-bold text-brand-blue block">{blogPosts.length}</span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Gallery Photos</span>
                    <span className="text-3xl font-heading font-bold text-brand-orange block">{gallery.length}</span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Safety Resources</span>
                    <span className="text-3xl font-heading font-bold text-brand-green block">{resources.length}</span>
                  </div>
                </div>

                {/* Subsections */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {/* Recent Applications Card */}
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                    <h3 className="font-heading font-bold text-lg mb-4 flex items-center justify-between">
                      <span>Recent Applications</span>
                      <button onClick={() => setActiveTab("applications")} className="text-xs text-brand-blue font-semibold hover:underline cursor-pointer">View All</button>
                    </h3>
                    <div className="space-y-4">
                      {applications.slice(0, 3).map((app) => (
                        <div key={app.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                          <div>
                            <h4 className="font-semibold text-sm">{app.fullName}</h4>
                            <p className="text-xs text-slate-500">{app.occupation} &bull; {app.city}</p>
                          </div>
                          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                            app.status === "Approved" ? "bg-green-100 text-green-700" :
                            app.status === "Rejected" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                          }`}>
                            {app.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Inquiries Card */}
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                    <h3 className="font-heading font-bold text-lg mb-4 flex items-center justify-between">
                      <span>Recent Inquiries</span>
                      <button onClick={() => setActiveTab("inquiries")} className="text-xs text-brand-blue font-semibold hover:underline cursor-pointer">View All</button>
                    </h3>
                    <div className="space-y-4">
                      {inquiries.slice(0, 3).map((inq) => (
                        <div key={inq.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center justify-between mb-1.5">
                            <h4 className="font-semibold text-sm">{inq.name}</h4>
                            <span className="text-[10px] font-bold tracking-wider uppercase bg-brand-blue/5 text-brand-blue px-2.5 py-0.5 rounded-full">
                              {inq.inquiryType}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-2">{inq.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Volunteer Applications Tab Content */}
            {activeTab === "applications" && (
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                        <th className="pb-4">Applicant</th>
                        <th className="pb-4">Details</th>
                        <th className="pb-4">Motivation</th>
                        <th className="pb-4 text-center">Status</th>
                        <th className="pb-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {applications.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50/50">
                          <td className="py-4 pr-4">
                            <span className="font-bold text-brand-dark block">{app.fullName}</span>
                            <span className="text-xs text-slate-500 block">{app.email}</span>
                            <span className="text-xs text-slate-500 block">{app.phone}</span>
                          </td>
                          <td className="py-4 pr-4">
                            <span className="block">{app.occupation}</span>
                            <span className="text-xs text-slate-500 block">{app.city} &bull; Age {app.age}</span>
                            <span className="text-xs text-slate-400 block">Available: {app.availability}</span>
                          </td>
                          <td className="py-4 pr-4 max-w-xs text-xs text-slate-600 leading-relaxed">
                            {app.motivation}
                          </td>
                          <td className="py-4 pr-4 text-center">
                            <span className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full ${
                              app.status === "Approved" ? "bg-green-100 text-green-700" :
                              app.status === "Rejected" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              {app.status === "Pending" && (
                                <>
                                  <button
                                    onClick={() => handleApproveApp(app.id)}
                                    className="p-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-xl transition-colors cursor-pointer"
                                    title="Approve Application"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleRejectApp(app.id)}
                                    className="p-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl transition-colors cursor-pointer"
                                    title="Reject Application"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => handleDeleteApp(app.id)}
                                className="p-2 bg-slate-100 hover:bg-red-100 text-slate-500 hover:text-red-700 rounded-xl transition-colors cursor-pointer"
                                title="Delete Record"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Inquiries Tab Content */}
            {activeTab === "inquiries" && (
              <div className="space-y-6">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg">{inq.name}</span>
                        <span className="text-xs font-bold uppercase tracking-wider bg-brand-blue/5 text-brand-blue px-3 py-1 rounded-full">
                          {inq.inquiryType} Inquiry
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 flex flex-wrap gap-x-4">
                        <span>Organization: <strong>{inq.organization}</strong></span>
                        <span>Email: <a href={`mailto:${inq.email}`} className="hover:underline text-brand-blue">{inq.email}</a></span>
                        <span>Phone: {inq.phone}</span>
                        <span>Submitted: {new Date(inq.submittedAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed pt-2">
                        {inq.message}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2 shrink-0">
                      {inq.status !== "Resolved" ? (
                        <button
                          onClick={() => handleInquiryAction(inq.id, "Resolved")}
                          className="px-4 py-2 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                        >
                          Resolve Inquiry
                        </button>
                      ) : (
                        <span className="text-xs font-bold text-brand-green flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1.5" /> Resolved
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Manage Events Tab Content */}
            {activeTab === "events" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Event Creation Form */}
                <div className="xl:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm h-fit">
                  <h3 className="font-heading font-bold text-xl mb-6 flex items-center">
                    <PlusCircle className="w-5 h-5 mr-2 text-brand-blue" />
                    {isEditingEvent ? "Edit Event / Campaign" : "Add New Event"}
                  </h3>
                  
                  {eventSuccess && (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs font-semibold mb-5">
                      {eventSuccess}
                    </div>
                  )}

                  <form onSubmit={isEditingEvent ? handleUpdateEvent : handleCreateEvent} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Event Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CPR hands-on drill"
                        value={eventForm.title}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Description</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Provide details about what participants will learn..."
                        value={eventForm.description}
                        onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Event Type</label>
                        <select
                          value={eventForm.eventType}
                          onChange={(e) => setEventForm({ ...eventForm, eventType: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        >
                          <option>Workshop</option>
                          <option>School Session</option>
                          <option>College Session</option>
                          <option>Community Session</option>
                          <option>Campaign</option>
                          <option>Training</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Event Date</label>
                        <input
                          type="date"
                          required
                          value={eventForm.eventDate}
                          onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Start Time</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 10:00 AM"
                          value={eventForm.startTime}
                          onChange={(e) => setEventForm({ ...eventForm, startTime: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">End Time</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 02:00 PM"
                          value={eventForm.endTime}
                          onChange={(e) => setEventForm({ ...eventForm, endTime: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Venue</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. YMCA Auditorium"
                          value={eventForm.venue}
                          onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">City</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. New Delhi"
                          value={eventForm.city}
                          onChange={(e) => setEventForm({ ...eventForm, city: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-grow py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
                      >
                        {isEditingEvent ? "Save Event Updates" : "Publish Event"}
                      </button>
                      {isEditingEvent && (
                        <button
                          type="button"
                          onClick={handleCancelEditEvent}
                          className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Published Events List */}
                <div className="xl:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                  <h3 className="font-heading font-bold text-xl mb-6">Published Campaigns & Events</h3>
                  <div className="space-y-4">
                    {events.map((evt) => (
                      <div key={evt.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100 hover:border-slate-200 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-base text-brand-dark">{evt.title}</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-blue/5 text-brand-blue px-2 py-0.5 rounded">
                              {evt.eventType}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            {evt.eventDate} &bull; {evt.startTime} - {evt.endTime}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {evt.venue}, {evt.city}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <div className="text-right">
                            <span className="text-xs font-semibold text-slate-500 block">Registrations</span>
                            <span className="text-lg font-heading font-bold text-brand-blue block">
                              {evt.registeredCount} / {evt.maxParticipants}
                            </span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => handleEditEventClick(evt)}
                              className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
                              title="Edit Event"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(evt.id)}
                              className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors cursor-pointer"
                              title="Delete Event"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Manage Stats Tab Content */}
            {activeTab === "stats" && (
              <div className="max-w-2xl bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                <h3 className="font-heading font-bold text-xl mb-6">Modify Live Impact Statistics</h3>
                
                {statsSuccess && (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs font-semibold mb-5">
                    {statsSuccess}
                  </div>
                )}

                <form onSubmit={handleUpdateStats} className="space-y-5">
                  {stats.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div>
                        <span className="font-bold text-sm text-brand-dark block">{s.name}</span>
                        <span className="text-xs text-slate-500 block">Display suffix: {s.suffix}</span>
                      </div>
                      
                      <div className="w-32 shrink-0">
                        <input
                          type="number"
                          required
                          value={statValues[s.id] !== undefined ? statValues[s.id] : s.value}
                          onChange={(e) => setStatValues({ ...statValues, [s.id]: Number(e.target.value) })}
                          className="w-full px-4 py-2 border border-slate-200 bg-white rounded-xl text-sm text-right focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}

                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-blue hover:bg-brand-blue/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm cursor-pointer"
                  >
                    Save & Publish Live Stats
                  </button>
                </form>
              </div>
            )}

            {/* Manage Blog Tab Content */}
            {activeTab === "blog" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Blog Post Form (Create or Edit) */}
                <div className="xl:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm h-fit">
                  <h3 className="font-heading font-bold text-xl mb-6 flex items-center">
                    <PlusCircle className="w-5 h-5 mr-2 text-brand-blue" />
                    {isEditingBlog ? "Edit Blog Post" : "Create New Blog Post"}
                  </h3>
                  
                  {blogSuccess && (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs font-semibold mb-5">
                      {blogSuccess}
                    </div>
                  )}

                  <form onSubmit={isEditingBlog ? handleUpdateBlog : handleCreateBlog} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Post Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CPR guidelines 2026 update"
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                        <select
                          value={blogForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        >
                          <option>Editorials</option>
                          <option>Community Stories</option>
                          <option>Research</option>
                          <option>First Aid Guides</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
                        <select
                          value={blogForm.status}
                          onChange={(e) => setBlogForm({ ...blogForm, status: e.target.value as any })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                        >
                          <option value="Draft">Draft</option>
                          <option value="Published">Published</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Excerpt (Summary)</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Provide a brief summary of the article..."
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Featured Image URL</label>
                      <input
                        type="text"
                        placeholder="e.g. /images/logo.png"
                        value={blogForm.featuredImage}
                        onChange={(e) => setBlogForm({ ...blogForm, featuredImage: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Content (Markdown / Text)</label>
                      <textarea
                        required
                        rows={8}
                        placeholder="Write full article body here..."
                        value={blogForm.content}
                        onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-grow py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm cursor-pointer"
                      >
                        {isEditingBlog ? "Save Post Updates" : "Publish Blog Post"}
                      </button>
                      
                      {isEditingBlog && (
                        <button
                          type="button"
                          onClick={handleCancelEditBlog}
                          className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Blog Posts List */}
                <div className="xl:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm font-sans text-brand-dark">
                  <h3 className="font-heading font-bold text-xl mb-6">Articles & Editorials</h3>
                  <div className="space-y-4">
                    {blogPosts.map((post) => (
                      <div key={post.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100 hover:border-slate-200 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-base text-brand-dark">{post.title}</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-blue/5 text-brand-blue px-2 py-0.5 rounded">
                              {post.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            Author: <strong>{post.authorName || "Pradeep Joshi"}</strong> &bull; {post.status}
                          </p>
                          <p className="text-[10px] text-slate-450 mt-1">
                            Slug: {post.slug}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2 shrink-0">
                          <button
                            onClick={() => handleEditBlogClick(post)}
                            className="p-2 bg-slate-200 hover:bg-brand-blue hover:text-white text-slate-650 rounded-xl transition-all cursor-pointer border border-transparent"
                            title="Edit Post"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(post.id)}
                            className="p-2 bg-slate-200 hover:bg-red-500 hover:text-white text-slate-650 rounded-xl transition-all cursor-pointer border border-transparent"
                            title="Delete Post"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Gallery Control Panel */}
            {activeTab === "gallery" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Photo Upload / Add Form */}
                <div className="xl:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm h-fit">
                  <h3 className="font-heading font-bold text-xl mb-6 flex items-center">
                    <PlusCircle className="w-5 h-5 mr-2 text-brand-blue" /> Add New Photo
                  </h3>
                  
                  {gallerySuccess && (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs font-semibold mb-5">
                      {gallerySuccess}
                    </div>
                  )}

                  <form onSubmit={handleCreateGalleryItem} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Photo Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Hands-on CPR session at school"
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Description / Caption</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Describe the activity, location, and participants..."
                        value={galleryForm.desc}
                        onChange={(e) => setGalleryForm({ ...galleryForm, desc: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                        <select
                          value={galleryForm.category}
                          onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue bg-white"
                        >
                          <option value="Workshops">Workshops</option>
                          <option value="Schools">Schools</option>
                          <option value="Colleges">Colleges</option>
                          <option value="Community">Community</option>
                          <option value="Campaigns">Campaigns</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Upload Photo File</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full px-4 py-2 text-sm border border-slate-200 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-brand-blue/5 file:text-brand-blue hover:file:bg-brand-blue/10 cursor-pointer bg-white"
                      />
                      <p className="text-[10px] text-slate-450 mt-1">Supports PNG, JPG, JPEG (Max 2MB)</p>
                    </div>

                    {galleryForm.image && (
                      <div className="mt-4 p-2 border border-slate-200 rounded-2xl bg-slate-50">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Image Preview</span>
                        <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-white flex items-center justify-center border border-slate-100">
                          <img 
                            src={galleryForm.image} 
                            alt="Upload Preview" 
                            className="max-h-full max-w-full object-contain p-2"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
                    >
                      Add to Gallery
                    </button>
                  </form>
                </div>

                {/* Gallery Photos List */}
                <div className="xl:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                  <h3 className="font-heading font-bold text-xl mb-6">Gallery Images ({gallery.length})</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto pr-2">
                    {gallery.map((item) => (
                      <div key={item.id} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-200 transition-all">
                        <div>
                          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-white mb-3 flex items-center justify-center border border-slate-150">
                            <img 
                              src={item.image} 
                              alt={item.title} 
                              className="max-h-full max-w-full object-contain p-1"
                            />
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm text-brand-dark line-clamp-1">{item.title}</span>
                            <span className="text-[9px] font-bold uppercase tracking-wider bg-brand-blue/5 text-brand-blue px-2 py-0.5 rounded shrink-0">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                            {item.desc}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 mt-auto">
                          <span className="text-[10px] text-slate-400">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteGalleryItem(item.id)}
                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded-xl transition-all cursor-pointer"
                            title="Delete Photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Manage Resources Control Panel */}
            {activeTab === "resources" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 font-sans text-brand-dark">
                {/* Resource Creation Form */}
                <div className="xl:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm h-fit">
                  <h3 className="font-heading font-bold text-xl mb-6 flex items-center">
                    <PlusCircle className="w-5 h-5 mr-2 text-brand-blue" /> Add Safety Resource
                  </h3>
                  
                  {resourceSuccess && (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs font-semibold mb-5">
                      {resourceSuccess}
                    </div>
                  )}

                  <form onSubmit={handleCreateResource} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Resource Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Bystander CPR Reference Guide"
                        value={resourceForm.title}
                        onChange={(e) => setResourceForm({ ...resourceForm, title: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                        <select
                          value={resourceForm.category}
                          onChange={(e) => setResourceForm({ ...resourceForm, category: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none bg-white"
                        >
                          <option>First Aid</option>
                          <option>Road Safety</option>
                          <option>Home Safety</option>
                          <option>Emergency Contacts</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">File Size</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 1.2 MB"
                          value={resourceForm.fileSize}
                          onChange={(e) => setResourceForm({ ...resourceForm, fileSize: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Description</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Describe the guide contents and how it helps..."
                        value={resourceForm.desc}
                        onChange={(e) => setResourceForm({ ...resourceForm, desc: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
                    >
                      Publish Resource
                    </button>
                  </form>
                </div>

                {/* Published Resources List */}
                <div className="xl:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
                  <h3 className="font-heading font-bold text-xl mb-6">Published Safety Resources ({resources.length})</h3>
                  <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {resources.map((res) => (
                      <div key={res.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100 hover:border-slate-200 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-base text-brand-dark">{res.title}</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-blue/5 text-brand-blue px-2 py-0.5 rounded">
                              {res.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {res.desc}
                          </p>
                          <span className="text-[10px] text-slate-450 block mt-1">
                            File Size: {res.fileSize} &bull; Downloads: {res.downloads}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteResource(res.id)}
                          className="p-2 hover:bg-red-50 text-red-600 rounded-xl transition-colors cursor-pointer shrink-0"
                          title="Delete Resource"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
