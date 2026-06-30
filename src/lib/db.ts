import { supabase } from "./supabase";

// Structure interfaces matching the user and PDF specifications
export interface VolunteerApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  age: number;
  occupation: string;
  skills: string;
  motivation: string;
  availability: string;
  status: "Pending" | "Approved" | "Rejected";
  submittedAt: string;
}

export interface Volunteer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  occupation: string;
  skills: string;
  availability: string;
  joinedDate: string;
  status: "Active" | "Inactive";
}

export interface ContactRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  message: string;
  inquiryType: "General" | "Volunteer" | "Partnership" | "Media" | "School" | "College" | "Community";
  status: "Unread" | "Read" | "Resolved";
  submittedAt: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  eventType: "Workshop" | "School Session" | "College Session" | "Community Session" | "Campaign" | "Training";
  eventDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  city: string;
  organizer: string;
  bannerImage: string;
  maxParticipants: number;
  registeredCount: number;
  status: "Upcoming" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  registeredAt: string;
}

export interface ImpactStat {
  id: string;
  name: string;
  value: number;
  suffix: string;
  iconName: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  profileImage: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  status: "Draft" | "Published";
  authorId: string;
  authorName?: string;
  authorBio?: string;
  publishedAt: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  color?: string;
  image: string;
  createdAt: string;
}

export interface Resource {
  id: string;
  title: string;
  category: string;
  fileSize: string;
  downloads: number;
  desc: string;
  createdAt?: string;
}

// Initial default data for local/fresh setups
const defaultData = {
  stats: [
    { id: "stat-1", name: "Citizens Reached", value: 0, suffix: "", iconName: "Users" },
    { id: "stat-2", name: "Sessions Conducted", value: 0, suffix: "", iconName: "Presentation" },
    { id: "stat-3", name: "Volunteers Registered", value: 0, suffix: "", iconName: "Heart" },
    { id: "stat-4", name: "Communities Impacted", value: 0, suffix: "", iconName: "Building" }
  ] as ImpactStat[],

  users: [
    {
      id: "usr-admin",
      name: "Pradeep Joshi",
      email: "admin@navpahal.org",
      role: "admin",
      profileImage: "/images/logo.png",
      createdAt: "2026-06-01T00:00:00Z",
      updatedAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "usr-nidhi",
      name: "Nidhi Saxena",
      email: "nidhi@navpahal.org",
      role: "coordinator",
      profileImage: "/images/logo.png",
      createdAt: "2026-06-01T00:00:00Z",
      updatedAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "usr-vikram",
      name: "Dr. Vikram Sen",
      email: "vikram@navpahal.org",
      role: "expert",
      profileImage: "/images/logo.png",
      createdAt: "2026-06-01T00:00:00Z",
      updatedAt: "2026-06-01T00:00:00Z"
    }
  ] as User[],

  events: [
    {
      id: "evt-1",
      title: "Golden Hour Responder Training",
      slug: "golden-hour-responder-training",
      description: "Learn hands-on CPR, severe bleeding control using tourniquets, and emergency recovery positions. Taught by certified medical first responders.",
      eventType: "Workshop",
      eventDate: "2026-07-15",
      startTime: "10:00 AM",
      endTime: "02:00 PM",
      venue: "Abhay Prashal Auditorium, Race Course Road",
      city: "Indore",
      organizer: "NavPahal Rescue Wing",
      bannerImage: "/images/bleeding-clinic.jpg",
      maxParticipants: 100,
      registeredCount: 0,
      status: "Upcoming",
      createdAt: "2026-05-25T08:00:00Z",
    },
    {
      id: "evt-2",
      title: "Youth Road Safety Action Forum",
      slug: "youth-road-safety-action",
      description: "An interactive seminar focusing on defensive driving, understanding road traffic signs, and immediate responder protocols for road crash sites.",
      eventType: "College Session",
      eventDate: "2026-07-22",
      startTime: "11:00 AM",
      endTime: "01:30 PM",
      venue: "DAVV Auditorium, Nalanda Campus",
      city: "Indore",
      organizer: "NavPahal Outreach Team",
      bannerImage: "/images/university-seminar.jpg",
      maxParticipants: 150,
      registeredCount: 0,
      status: "Upcoming",
      createdAt: "2026-05-28T09:00:00Z",
    },
    {
      id: "evt-3",
      title: "Home Hazard & Fire Safety Workshop",
      slug: "home-fire-safety-workshop",
      description: "Practical seminar for home safety, electrical fire prevention, LPG leak response, and evacuation planning. Ideal for families and RWA members.",
      eventType: "Community Session",
      eventDate: "2026-05-12",
      startTime: "04:00 PM",
      endTime: "06:00 PM",
      venue: "Community Center, Shalimar Township",
      city: "Indore",
      organizer: "NavPahal Safety Wing",
      bannerImage: "/images/fire-safety.jpg",
      maxParticipants: 80,
      registeredCount: 0,
      status: "Completed",
      createdAt: "2026-04-10T10:00:05Z",
    }
  ] as Event[],

  blogPosts: [
    {
      id: "post-1",
      title: "Empowering Citizen Responders: A new model for public safety",
      slug: "empowering-citizen-responders",
      category: "Editorials",
      excerpt: "Why relying solely on ambulances is not enough. How decentralized bystander networks are changing the emergency response game in urban India.",
      content: "In metropolitan areas across India, dispatching an ambulance to a critical patient is bound by structural delays. Dense traffic, narrow alleyways, and unmapped addresses mean that the average response time for professional paramedics exceeds 18 minutes. For a victim experiencing a severe cardiac arrest or arterial bleeding, this delay is fatal.\n\nThe clinical reality is that survival decreases by 10% for every minute without emergency aid. To solve this, we must shift our perspective: the ultimate first responder is not the ambulance, but the bystander already present on the scene. If that bystander has the physical confidence to stem a bleed or perform chest compressions, the patient survives.\n\nNavPahal's citizen-first model focuses on decentralizing emergency skills. By training school teachers, security guards, university students, and delivery drivers, we create a human network of active responders. Our goal is to ensure that wherever an accident happens, a prepared citizen is within a 2-minute radius.",
      featuredImage: "/images/logo.png",
      status: "Published",
      authorId: "usr-admin",
      publishedAt: "2026-06-04T12:00:00Z",
      createdAt: "2026-06-04T12:00:00Z"
    },
    {
      id: "post-2",
      title: "Saving Lives in Noida Sector 15: An RWA safety success story",
      slug: "saving-lives-in-noida-sector-15",
      category: "Community Stories",
      excerpt: "How a resident deployed CPR training basics learned in our workshop to save a neighbor experiencing sudden cardiac arrest.",
      content: "Last month, NavPahal conducted a weekend Community Safety Session for the Resident Welfare Association (RWA) of Sector 15, Noida. Over 60 residents joined, practicing chest compressions on manikins and learning regulator checks for LPG tanks. Two weeks later, this training was put to the test.\n\nMr. K. R. Sharma, a 67-year-old resident, collapsed in the society park during a morning walk. Witnessing this, Mr. Sameer Verma, who had averaged our safety workshop, immediately verified responsiveness, instructed bystanders to dial emergency helpline 112, and started high-quality chest compressions.\n\nBy maintaining compressions for nearly 8 minutes until the ambulance arrived, Sameer kept Mr. Sharma's brain cells oxygenated. Today, Mr. Sharma has made a full recovery. This incident proves that community training is not just educational—it is directly life-saving.",
      featuredImage: "/images/logo.png",
      status: "Published",
      authorId: "usr-nidhi",
      publishedAt: "2026-05-28T10:00:00Z",
      createdAt: "2026-05-28T10:00:00Z"
    },
    {
      id: "post-3",
      title: "The Golden Hour: Clinical significance of early trauma care",
      slug: "the-golden-hour-clinical-significance",
      category: "Research",
      excerpt: "Analyzing the impact of bystanders. Statistics show how bleeding control and airway securement reduce accident fatality rates by 40%.",
      content: "In clinical emergency medicine, the 'Golden Hour' represents the initial sixty minutes after a traumatic injury. During this period, prompt medical intervention is highly likely to prevent death or permanent disability.\n\nResearch shows that over 50% of roadway trauma deaths occur due to airway obstruction or arterial hemorrhage within the first 10 minutes. If a bystander can stabilize the airway, place the casualty in a recovery position, or apply a tourniquet, the survival rate increases dramatically.\n\nBystander action is a clinical bridge. By stabilizing the cervical spine and managing external bleeding, the helper ensures that when the surgeon finally receives the patient in the operating room, the patient has stable vitals, reducing complications during emergency surgeries.",
      featuredImage: "/images/logo.png",
      status: "Published",
      authorId: "usr-vikram",
      publishedAt: "2026-05-18T09:00:00Z",
      createdAt: "2026-05-18T09:00:00Z"
    },
    {
      id: "post-4",
      title: "Equipping Your Car: What belongs in a roadside medical kit",
      slug: "equipping-your-car-roadside-medical-kit",
      category: "First Aid Guides",
      excerpt: "Standard bandages are not enough. Here are the 6 critical tools you must carry in your vehicle for emergency crash responder readiness.",
      content: "Most standard first aid kits sold with cars in India contain little more than adhesive bandages, gauze, and a bottle of antiseptic. While useful for minor cuts, these kits are useless at a severe highway crash scene where passengers have compound fractures or heavy arterial bleeds.\n\nTo be an effective roadside responder, you must carry tools that can stem severe hemorrhages and protect yourself. We recommend upgrading your car's kit with a professional tactical tourniquet, heavy trauma shears to cut seatbelts, and a pocket resuscitation mask.\n\nA tourniquet is the single most effective tool to stop life-threatening limb bleeding. Traumatic hemorrhage can cause death in less than 3 minutes. Carrying a tourniquet and knowing how to apply it can save your passenger or a stranger on the highway.",
      featuredImage: "/images/logo.png",
      status: "Published",
      authorId: "usr-admin",
      publishedAt: "2026-05-10T14:00:00Z",
      createdAt: "2026-05-10T14:00:00Z"
    }
  ] as BlogPost[],

  gallery: [
    {
      id: "g-1",
      title: "CPR Hands-on Practice with Manikins",
      category: "Workshops",
      desc: "Bystanders practicing correct hand placement, rhythm, and compression depth on CPR manikins under coordinator oversight at Vijay Nagar, Indore.",
      image: "/images/cpr-training.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "g-2",
      title: "First Aid Training in High Schools",
      category: "Schools",
      desc: "Students practicing hands-on CPR drills on adult-sized manikins under instructor supervision.",
      image: "/images/school-training.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "g-3",
      title: "NavPahal Bystander Campaign Launch",
      category: "Campaigns",
      desc: "NavPahal launched the Bystander Campaign to empower everyday citizens with the knowledge and confidence to act during medical emergencies in Indore and Bhopal.",
      image: "/images/bystander-launch.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "g-4",
      title: "University Trauma Seminar",
      category: "Colleges",
      desc: "University students and NCC/NSS cadets attending a trauma response and first aid seminar in Indore.",
      image: "/images/university-seminar.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "g-5",
      title: "Community Safety Drill",
      category: "Community",
      desc: "Residents practicing hands-on stretcher carry, wound bandaging, and community evacuation routes during a residential safety drill in Indore.",
      image: "/images/community-drill.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "g-6",
      title: "Bleeding Control Clinic",
      category: "Workshops",
      desc: "Hands-on tourniquet and gauze packing training conducted by certified medical first responders.",
      image: "/images/bleeding-clinic.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    },
    {
      id: "g-7",
      title: "RWA Fire Safety & LPG Awareness",
      category: "Community",
      desc: "Residents practicing fire extinguisher operations and LPG safety checks during a residential drill in Indore.",
      image: "/images/fire-safety.jpg",
      createdAt: "2026-06-01T00:00:00Z"
    }
  ] as GalleryItem[],

  resources: [
    {
      id: "res-1",
      title: "Bystander CPR Quick Reference Card",
      category: "First Aid",
      fileSize: "1.2 MB",
      downloads: 3410,
      desc: "Compact pocket-sized card detailing compressions, breathing ratios, and hand placements for adult and pediatric emergency resuscitation."
    },
    {
      id: "res-2",
      title: "Good Samaritan Law & Crash Triage Guide",
      category: "Road Safety",
      fileSize: "2.4 MB",
      downloads: 1890,
      desc: "Understand your legal rights when helping traffic accident casualties in India, alongside basic secure scene protocols."
    },
    {
      id: "res-3",
      title: "Household Fire & LPG Safety Checklist",
      category: "Home Safety",
      fileSize: "980 KB",
      downloads: 2540,
      desc: "Practical audit sheet for home safety, checking fire exits, electrical loads, gas regulators, and domestic preparedness."
    },
    {
      id: "res-4",
      title: "Emergency Contacts Directory (Delhi-NCR)",
      category: "Emergency Contacts",
      fileSize: "750 KB",
      downloads: 4120,
      desc: "Consolidated directory containing emergency numbers, major public trauma centers, and district-level fire and ambulance channels."
    }
  ] as Resource[]
};

let bootstrapped = false;
async function ensureBootstrapped() {
  if (bootstrapped) return;
  try {
    // 1. Check & seed impact_stats
    const { count: statsCount, error: statsError } = await supabase
      .from("impact_stats")
      .select("*", { count: "exact", head: true });

    if (statsError) {
      console.warn("Bootstrap skipped: Database tables might not exist yet. Please run schema.sql:", statsError.message);
      return;
    }

    if (statsCount === 0) {
      console.log("Seeding stats...");
      const statsSeed = defaultData.stats.map(s => ({
        id: s.id,
        name: s.name,
        value: s.value,
        suffix: s.suffix || "",
        iconname: s.iconName || ""
      }));
      await supabase.from("impact_stats").insert(statsSeed);
    }

    // 2. Check & seed users
    const { count: usersCount } = await supabase
      .from("users")
      .select("*", { count: "exact", head: true });
    if (usersCount === 0) {
      console.log("Seeding users...");
      const usersSeed = defaultData.users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        profile_image: u.profileImage
      }));
      await supabase.from("users").insert(usersSeed);
    }

    // 3. Check & seed events
    const { count: eventsCount } = await supabase
      .from("events")
      .select("*", { count: "exact", head: true });
    if (eventsCount === 0) {
      console.log("Seeding events...");
      const eventsSeed = defaultData.events.map(e => ({
        id: e.id,
        title: e.title,
        slug: e.slug,
        description: e.description,
        eventtype: e.eventType,
        eventdate: e.eventDate,
        starttime: e.startTime,
        endtime: e.endTime,
        venue: e.venue,
        city: e.city,
        organizer: e.organizer,
        bannerimage: e.bannerImage,
        maxparticipants: e.maxParticipants,
        registeredcount: e.registeredCount,
        status: e.status
      }));
      await supabase.from("events").insert(eventsSeed);
    }

    // 4. Check & seed blog_posts
    const { count: blogCount } = await supabase
      .from("blog_posts")
      .select("*", { count: "exact", head: true });
    if (blogCount === 0) {
      console.log("Seeding blog posts...");
      const blogSeed = defaultData.blogPosts.map(bp => ({
        id: bp.id,
        title: bp.title,
        slug: bp.slug,
        category: bp.category || "Editorials",
        excerpt: bp.excerpt || "",
        content: bp.content,
        featured_image: bp.featuredImage,
        status: bp.status,
        author_id: bp.authorId,
        published_at: bp.publishedAt || new Date().toISOString()
      }));
      await supabase.from("blog_posts").insert(blogSeed);
    }

    // 5. Check & seed gallery
    const { count: galleryCount } = await supabase
      .from("gallery")
      .select("*", { count: "exact", head: true });
    if (galleryCount === 0) {
      console.log("Seeding gallery...");
      const gallerySeed = defaultData.gallery.map(g => ({
        id: g.id,
        title: g.title,
        category: g.category,
        desc: g.desc || "",
        image: g.image,
        created_at: g.createdAt
      }));
      await supabase.from("gallery").insert(gallerySeed);
    }

    // 6. Check & seed resources
    const { count: resourcesCount } = await supabase
      .from("resources")
      .select("*", { count: "exact", head: true });
    if (resourcesCount === 0) {
      console.log("Seeding resources...");
      const resourcesSeed = defaultData.resources.map(r => ({
        id: r.id,
        title: r.title,
        category: r.category,
        file_size: r.fileSize,
        downloads: r.downloads,
        desc: r.desc
      }));
      await supabase.from("resources").insert(resourcesSeed);
    }

    bootstrapped = true;
  } catch (err) {
    console.error("Bootstrap database failure:", err);
  }
}

// ----------------------------------------------------
// UNIFIED DATABASE ADAPTER EXPORTS (Asynchronous APIs)
// ----------------------------------------------------
export const db = {
  // Volunteer Applications
  getApplications: async (): Promise<VolunteerApplication[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("volunteers")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getApplications error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      fullName: r.fullname,
      email: r.email,
      phone: r.phone,
      city: r.city,
      age: r.age,
      occupation: r.occupation,
      skills: r.skills,
      motivation: r.motivation,
      availability: r.availability,
      status: r.status as any,
      submittedAt: r.created_at,
    }));
  },

  addApplication: async (app: Omit<VolunteerApplication, "id" | "status" | "submittedAt">): Promise<VolunteerApplication> => {
    await ensureBootstrapped();
    const id = `app-${Date.now()}`;
    
    const { data, error } = await supabase
      .from("volunteers")
      .insert({
        id,
        fullname: app.fullName,
        email: app.email,
        phone: app.phone,
        city: app.city,
        age: app.age,
        occupation: app.occupation,
        skills: app.skills,
        motivation: app.motivation,
        availability: app.availability,
        status: 'Pending'
      })
      .select()
      .single();

    if (error) throw error;

    return {
      ...app,
      id,
      status: "Pending",
      submittedAt: data.created_at,
    };
  },

  updateApplicationStatus: async (id: string, status: "Approved" | "Rejected"): Promise<boolean> => {
    await ensureBootstrapped();
    
    const { error } = await supabase
      .from("volunteers")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("updateApplicationStatus error:", error);
      return false;
    }

    // If approved, update volunteers registered count in stats (stat-3)
    if (status === "Approved") {
      const { data: statData } = await supabase
        .from("impact_stats")
        .select("value")
        .eq("id", "stat-3")
        .single();
        
      const currentValue = statData ? statData.value : 0;
      await supabase
        .from("impact_stats")
        .update({ value: currentValue + 1 })
        .eq("id", "stat-3");
    }

    return true;
  },

  deleteApplication: async (id: string): Promise<boolean> => {
    await ensureBootstrapped();
    const { error } = await supabase
      .from("volunteers")
      .delete()
      .eq("id", id);
      
    return !error;
  },

  // Volunteers (only approved list)
  getVolunteers: async (): Promise<Volunteer[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("volunteers")
      .select("*")
      .eq("status", "Approved")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getVolunteers error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: `vol-${r.id.split("-")[1] || r.id}`,
      fullName: r.fullname,
      email: r.email,
      phone: r.phone,
      city: r.city,
      occupation: r.occupation,
      skills: r.skills,
      availability: r.availability,
      joinedDate: r.created_at ? r.created_at.split("T")[0] : new Date().toISOString().split("T")[0],
      status: "Active",
    }));
  },

  // Contact Inquiries & Partnership Requests
  getInquiries: async (): Promise<ContactRequest[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getInquiries error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      phone: r.phone,
      organization: r.organization,
      message: r.message,
      inquiryType: r.inquirytype as any,
      status: r.status as any,
      submittedAt: r.created_at,
    }));
  },

  addInquiry: async (inq: Omit<ContactRequest, "id" | "status" | "submittedAt">): Promise<ContactRequest> => {
    await ensureBootstrapped();
    const id = `inq-${Date.now()}`;

    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        id,
        name: inq.name,
        email: inq.email,
        phone: inq.phone,
        organization: inq.organization || "",
        message: inq.message,
        inquirytype: inq.inquiryType || "General",
        status: "Unread",
      })
      .select()
      .single();

    if (error) throw error;

    return {
      ...inq,
      id,
      status: "Unread",
      submittedAt: data.created_at,
    };
  },

  updateInquiryStatus: async (id: string, status: "Read" | "Resolved"): Promise<boolean> => {
    await ensureBootstrapped();
    const { error } = await supabase
      .from("contact_messages")
      .update({ status })
      .eq("id", id);
      
    return !error;
  },

  // Events
  getEvents: async (): Promise<Event[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("eventdate", { ascending: false });

    if (error) {
      console.error("getEvents error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      description: r.description,
      eventType: r.eventtype as any,
      eventDate: r.eventdate,
      startTime: r.starttime,
      endTime: r.endtime,
      venue: r.venue,
      city: r.city,
      organizer: r.organizer,
      bannerImage: r.bannerimage || "/images/logo.png",
      maxParticipants: r.maxparticipants,
      registeredCount: r.registeredcount,
      status: r.status as any,
      createdAt: r.created_at,
    }));
  },

  addEvent: async (event: Omit<Event, "id" | "registeredCount" | "createdAt" | "status">): Promise<Event> => {
    await ensureBootstrapped();
    const id = `evt-${Date.now()}`;
    
    const { data, error } = await supabase
      .from("events")
      .insert({
        id,
        title: event.title,
        slug: event.slug,
        description: event.description,
        eventtype: event.eventType || "Workshop",
        eventdate: event.eventDate,
        starttime: event.startTime || "",
        endtime: event.endTime || "",
        venue: event.venue || "",
        city: event.city || "",
        organizer: event.organizer || "",
        bannerimage: event.bannerImage || "",
        maxparticipants: event.maxParticipants || 100,
        registeredcount: 0,
        status: "Upcoming",
      })
      .select()
      .single();

    if (error) throw error;

    return {
      ...event,
      id,
      registeredCount: 0,
      status: "Upcoming",
      createdAt: data.created_at,
    };
  },

  registerForEvent: async (reg: Omit<EventRegistration, "id" | "registeredAt">): Promise<EventRegistration> => {
    await ensureBootstrapped();
    const id = `reg-${Date.now()}`;
    
    const { data, error } = await supabase
      .from("event_registrations")
      .insert({
        id,
        eventid: reg.eventId,
        fullname: reg.fullName,
        email: reg.email,
        phone: reg.phone,
        organization: reg.organization || "",
      })
      .select()
      .single();

    if (error) throw error;

    // Increment registeredcount on events table
    const { data: eventData } = await supabase
      .from("events")
      .select("registeredcount")
      .eq("id", reg.eventId)
      .single();

    const currentCount = eventData ? eventData.registeredcount : 0;
    await supabase
      .from("events")
      .update({ registeredcount: currentCount + 1 })
      .eq("id", reg.eventId);

    // Update stat-1 (Citizens Reached)
    const { data: statData } = await supabase
      .from("impact_stats")
      .select("value")
      .eq("id", "stat-1")
      .single();
      
    const currentStat = statData ? statData.value : 0;
    await supabase
      .from("impact_stats")
      .update({ value: currentStat + 1 })
      .eq("id", "stat-1");

    return {
      ...reg,
      id,
      registeredAt: data.registered_at,
    };
  },

  getRegistrations: async (): Promise<EventRegistration[]> => {
    await ensureBootstrapped();
    
    const { data, error } = await supabase
      .from("event_registrations")
      .select(`
        id,
        eventid,
        fullname,
        email,
        phone,
        organization,
        registered_at,
        events ( title )
      `)
      .order("registered_at", { ascending: false });

    if (error) {
      console.error("getRegistrations error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      eventId: r.eventid,
      eventTitle: r.events ? (r.events as any).title : "Unknown Event",
      fullName: r.fullname,
      email: r.email,
      phone: r.phone,
      organization: r.organization,
      registeredAt: r.registered_at,
    }));
  },

  // Stats
  getStats: async (): Promise<ImpactStat[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("impact_stats")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("getStats error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      name: r.name,
      value: r.value,
      suffix: r.suffix || "",
      iconName: r.iconname || "",
    }));
  },

  updateStats: async (statsToUpdate: { id: string; value: number }[]): Promise<boolean> => {
    await ensureBootstrapped();
    let success = true;
    for (const item of statsToUpdate) {
      const { error } = await supabase
        .from("impact_stats")
        .update({ value: item.value })
        .eq("id", item.id);
        
      if (error) {
        console.error(`updateStats error for id ${item.id}:`, error);
        success = false;
      }
    }
    return success;
  },

  // Blog Posts
  getBlogPosts: async (): Promise<BlogPost[]> => {
    await ensureBootstrapped();
    
    const { data, error } = await supabase
      .from("blog_posts")
      .select(`
        id,
        title,
        slug,
        category,
        excerpt,
        content,
        featured_image,
        status,
        author_id,
        published_at,
        created_at,
        users ( name )
      `)
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getBlogPosts error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      category: r.category || "Editorials",
      excerpt: r.excerpt || "",
      content: r.content,
      featuredImage: r.featured_image || "/images/logo.png",
      status: r.status as any,
      authorId: r.author_id,
      authorName: r.users ? (r.users as any).name : "Pradeep Joshi",
      publishedAt: r.published_at || r.created_at,
      createdAt: r.created_at,
    }));
  },

  getBlogPostBySlug: async (slug: string): Promise<BlogPost | null> => {
    await ensureBootstrapped();
    
    const { data, error } = await supabase
      .from("blog_posts")
      .select(`
        id,
        title,
        slug,
        category,
        excerpt,
        content,
        featured_image,
        status,
        author_id,
        published_at,
        created_at,
        users ( name )
      `)
      .eq("slug", slug)
      .maybeSingle();

    if (error || !data) {
      if (error) console.error("getBlogPostBySlug error:", error);
      return null;
    }

    return {
      id: data.id,
      title: data.title,
      slug: data.slug,
      category: data.category || "Editorials",
      excerpt: data.excerpt || "",
      content: data.content,
      featuredImage: data.featured_image || "/images/logo.png",
      status: data.status as any,
      authorId: data.author_id,
      authorName: data.users ? (data.users as any).name : "Pradeep Joshi",
      publishedAt: data.published_at || data.created_at,
      createdAt: data.created_at,
    };
  },

  addBlogPost: async (post: Omit<BlogPost, "id" | "publishedAt" | "createdAt">): Promise<BlogPost> => {
    await ensureBootstrapped();
    const id = `post-${Date.now()}`;
    const publishedAt = post.status === "Published" ? new Date().toISOString() : null;

    const { data, error } = await supabase
      .from("blog_posts")
      .insert({
        id,
        title: post.title,
        slug: post.slug,
        category: post.category || "Editorials",
        excerpt: post.excerpt || "",
        content: post.content,
        featured_image: post.featuredImage || "/images/logo.png",
        status: post.status || "Draft",
        author_id: post.authorId || "usr-admin",
        published_at: publishedAt,
      })
      .select()
      .single();

    if (error) throw error;

    return {
      ...post,
      id,
      publishedAt: data.published_at || data.created_at,
      createdAt: data.created_at,
    };
  },

  updateBlogPost: async (id: string, post: Partial<BlogPost>): Promise<boolean> => {
    await ensureBootstrapped();
    
    const payload: any = {};
    if (post.title !== undefined) payload.title = post.title;
    if (post.slug !== undefined) payload.slug = post.slug;
    if (post.category !== undefined) payload.category = post.category;
    if (post.excerpt !== undefined) payload.excerpt = post.excerpt;
    if (post.content !== undefined) payload.content = post.content;
    if (post.featuredImage !== undefined) payload.featured_image = post.featuredImage;
    if (post.status !== undefined) {
      payload.status = post.status;
      if (post.status === "Published") {
        payload.published_at = new Date().toISOString();
      }
    }

    const { error } = await supabase
      .from("blog_posts")
      .update(payload)
      .eq("id", id);

    return !error;
  },

  deleteBlogPost: async (id: string): Promise<boolean> => {
    await ensureBootstrapped();
    const { error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", id);
      
    return !error;
  },

  // Newsletter
  addNewsletterSubscriber: async (email: string): Promise<boolean> => {
    await ensureBootstrapped();
    const normalizedEmail = email.toLowerCase().trim();
    
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: normalizedEmail });

    if (error) {
      if (error.code === "23505") {
        return true; // Already subscribed
      }
      console.error("addNewsletterSubscriber error:", error);
      throw error;
    }
    
    return true;
  },

  // Gallery Items
  getGalleryItems: async (): Promise<GalleryItem[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getGalleryItems error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      desc: r.desc || "",
      image: r.image,
      createdAt: r.created_at
    }));
  },

  addGalleryItem: async (item: Omit<GalleryItem, "id" | "createdAt">): Promise<GalleryItem> => {
    await ensureBootstrapped();
    const id = `g-${Date.now()}`;

    const { data, error } = await supabase
      .from("gallery")
      .insert({
        id,
        title: item.title,
        category: item.category,
        desc: item.desc || "",
        image: item.image
      })
      .select()
      .single();

    if (error) throw error;

    return {
      ...item,
      id,
      createdAt: data.created_at
    };
  },

  deleteGalleryItem: async (id: string): Promise<boolean> => {
    await ensureBootstrapped();
    const { error } = await supabase
      .from("gallery")
      .delete()
      .eq("id", id);
      
    return !error;
  },

  // Events Update & Delete
  updateEvent: async (id: string, event: Partial<Event>): Promise<boolean> => {
    await ensureBootstrapped();
    
    const payload: any = {};
    if (event.title !== undefined) payload.title = event.title;
    if (event.slug !== undefined) payload.slug = event.slug;
    if (event.description !== undefined) payload.description = event.description;
    if (event.eventType !== undefined) payload.eventtype = event.eventType;
    if (event.eventDate !== undefined) payload.eventdate = event.eventDate;
    if (event.startTime !== undefined) payload.starttime = event.startTime;
    if (event.endTime !== undefined) payload.endtime = event.endTime;
    if (event.venue !== undefined) payload.venue = event.venue;
    if (event.city !== undefined) payload.city = event.city;
    if (event.organizer !== undefined) payload.organizer = event.organizer;
    if (event.bannerImage !== undefined) payload.bannerimage = event.bannerImage;
    if (event.maxParticipants !== undefined) payload.maxparticipants = event.maxParticipants;
    if (event.status !== undefined) payload.status = event.status;

    const { error } = await supabase
      .from("events")
      .update(payload)
      .eq("id", id);

    return !error;
  },

  deleteEvent: async (id: string): Promise<boolean> => {
    await ensureBootstrapped();
    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", id);
      
    return !error;
  },

  // Safety Resources
  getResources: async (): Promise<Resource[]> => {
    await ensureBootstrapped();
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getResources error:", error);
      return [];
    }

    return data.map((r: any) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      fileSize: r.file_size,
      downloads: r.downloads,
      desc: r.desc || "",
      createdAt: r.created_at,
    }));
  },

  addResource: async (res: Omit<Resource, "id" | "downloads" | "createdAt">): Promise<Resource> => {
    await ensureBootstrapped();
    const id = `res-${Date.now()}`;

    const { data, error } = await supabase
      .from("resources")
      .insert({
        id,
        title: res.title,
        category: res.category,
        file_size: res.fileSize || "1.0 MB",
        downloads: 0,
        desc: res.desc || "",
      })
      .select()
      .single();

    if (error) throw error;

    return {
      ...res,
      id,
      downloads: 0,
      createdAt: data.created_at,
    };
  },

  deleteResource: async (id: string): Promise<boolean> => {
    await ensureBootstrapped();
    const { error } = await supabase
      .from("resources")
      .delete()
      .eq("id", id);
      
    return !error;
  }
};
