// Define the local database file path inside the workspace for fallback persistence
const DB_FILE = "data/db.json";

// Conditionally require fs and path only when running in Node.js environment (local fallback)
let fs: any = null;
let path: any = null;
if (typeof process !== "undefined" && typeof window === "undefined" && !(process.env as any).DB) {
  try {
    fs = require("fs");
    path = require("path");
  } catch (e) {
    // Modules not available in Edge environment
  }
}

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


// Initial default data for local/fresh setups
const defaultData = {
  applications: [] as VolunteerApplication[],

  volunteers: [] as Volunteer[],

  inquiries: [] as ContactRequest[],

  events: [
    {
      id: "evt-1",
      title: "Golden Hour Responder Training",
      slug: "golden-hour-responder-training",
      description: "Learn hands-on CPR, severe bleeding control using tourniquets, and emergency recovery positions. Taught by certified medical first responders.",
      eventType: "Workshop",
      eventDate: "",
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
      eventDate: "",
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

  registrations: [] as EventRegistration[],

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
      content: "Last month, NavPahal conducted a weekend Community Safety Session for the Resident Welfare Association (RWA) of Sector 15, Noida. Over 60 residents joined, practicing chest compressions on manikins and learning regulator checks for LPG tanks. Two weeks later, this training was put to the test.\n\nMr. K. R. Sharma, a 67-year-old resident, collapsed in the society park during a morning walk. Witnessing this, Mr. Sameer Verma, who had attended our safety workshop, immediately verified responsiveness, instructed bystanders to dial emergency helpline 112, and started high-quality chest compressions.\n\nBy maintaining compressions for nearly 8 minutes until the ambulance arrived, Sameer kept Mr. Sharma's brain cells oxygenated. Today, Mr. Sharma has made a full recovery. This incident proves that community training is not just educational—it is directly life-saving.",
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
  ] as BlogPost[]
};

// Helper to check for Cloudflare D1 binding
function getD1Binding() {
  if (typeof process !== "undefined" && (process.env as any).DB) {
    return (process.env as any).DB;
  }
  if (typeof globalThis !== "undefined" && (globalThis as any).DB) {
    return (globalThis as any).DB;
  }
  return null;
}

// ----------------------------------------------------
// LOCAL JSON FILE ADAPTER (persisted locally)
// ----------------------------------------------------
function readLocalDb() {
  try {
    const resolvedDbFile = path.resolve(process.cwd(), DB_FILE);
    const dir = path.dirname(resolvedDbFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(resolvedDbFile)) {
      fs.writeFileSync(resolvedDbFile, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }
    const content = fs.readFileSync(resolvedDbFile, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading database file, using fallback:", error);
    return defaultData;
  }
}

function writeLocalDb(data: typeof defaultData) {
  try {
    const resolvedDbFile = path.resolve(process.cwd(), DB_FILE);
    const dir = path.dirname(resolvedDbFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(resolvedDbFile, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing to database file:", error);
    return false;
  }
}

// ----------------------------------------------------
// CLOUDFLARE D1 ADAPTER (SQLite operations)
// ----------------------------------------------------
async function initializeD1(d1: any) {
  // Check if D1 contains any tables. If fresh, bootstrap stats and default events
  try {
    const checkTable = await d1.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='impact_stats'").first();
    if (!checkTable) {
      // D1 schema not run yet. Run the schema migrations if schema exists or skip.
      console.warn("D1 table 'impact_stats' does not exist. Please run schema.sql using wrangler.");
      return;
    }

    const statsCount = await d1.prepare("SELECT COUNT(*) as count FROM impact_stats").first("count");
    if (statsCount === 0) {
      // Insert default stats
      for (const stat of defaultData.stats) {
        await d1.prepare("INSERT INTO impact_stats (id, name, value, suffix, iconName) VALUES (?, ?, ?, ?, ?)")
          .bind(stat.id, stat.name, stat.value, stat.suffix, stat.iconName)
          .run();
      }
      // Insert default events
      for (const evt of defaultData.events) {
        await d1.prepare("INSERT INTO events (id, title, slug, description, eventType, eventDate, startTime, endTime, venue, city, organizer, bannerImage, maxParticipants, registeredCount, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(evt.id, evt.title, evt.slug, evt.description, evt.eventType, evt.eventDate, evt.startTime, evt.endTime, evt.venue, evt.city, evt.organizer, evt.bannerImage, evt.maxParticipants, evt.registeredCount, evt.status)
          .run();
      }
      // Insert default users
      for (const usr of defaultData.users) {
        await d1.prepare("INSERT INTO users (id, name, email, role, profile_image) VALUES (?, ?, ?, ?, ?)")
          .bind(usr.id, usr.name, usr.email, usr.role, usr.profileImage)
          .run();
      }
      // Insert default blog posts
      for (const post of defaultData.blogPosts) {
        await d1.prepare("INSERT INTO blog_posts (id, title, slug, excerpt, content, featured_image, status, author_id, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(post.id, post.title, post.slug, post.excerpt, post.content, post.featuredImage, post.status, post.authorId, post.publishedAt)
          .run();
      }
    }
  } catch (e) {
    console.error("Failed to check/bootstrap Cloudflare D1:", e);
  }
}

// Global variable to track if D1 is bootstrapped
let d1Initialized = false;

// ----------------------------------------------------
// UNIFIED DATABASE ADAPTER EXPORTS (Asynchronous APIs)
// ----------------------------------------------------
export const db = {
  // Volunteer Applications
  getApplications: async (): Promise<VolunteerApplication[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const { results } = await d1.prepare("SELECT * FROM volunteers ORDER BY created_at DESC").all();
      return results.map((r: any) => ({
        id: r.id,
        fullName: r.fullName,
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
    } else {
      return readLocalDb().applications;
    }
  },

  addApplication: async (app: Omit<VolunteerApplication, "id" | "status" | "submittedAt">): Promise<VolunteerApplication> => {
    const d1 = getD1Binding();
    const id = `app-${Date.now()}`;
    const submittedAt = new Date().toISOString();
    
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      await d1.prepare("INSERT INTO volunteers (id, fullName, email, phone, city, age, occupation, skills, motivation, availability, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)")
        .bind(id, app.fullName, app.email, app.phone, app.city, app.age, app.occupation, app.skills, app.motivation, app.availability, submittedAt)
        .run();
      return {
        ...app,
        id,
        status: "Pending",
        submittedAt,
      };
    } else {
      const data = readLocalDb();
      const newApp: VolunteerApplication = {
        ...app,
        id,
        status: "Pending",
        submittedAt,
      };
      data.applications.unshift(newApp);
      writeLocalDb(data);
      return newApp;
    }
  },

  updateApplicationStatus: async (id: string, status: "Approved" | "Rejected"): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      
      // Update status in volunteers table
      const info = await d1.prepare("UPDATE volunteers SET status = ? WHERE id = ?").bind(status, id).run();
      if (!info.success) return false;

      // If approved, update registered count in stats
      if (status === "Approved") {
        await d1.prepare("UPDATE impact_stats SET value = value + 1 WHERE id = 'stat-3'").run();
      }
      return true;
    } else {
      const data = readLocalDb();
      const appIndex = data.applications.findIndex((a: VolunteerApplication) => a.id === id);
      if (appIndex === -1) return false;

      data.applications[appIndex].status = status;

      if (status === "Approved") {
        const app = data.applications[appIndex];
        const volExists = data.volunteers.some((v: Volunteer) => v.email === app.email);
        if (!volExists) {
          const newVol: Volunteer = {
            id: `vol-${Date.now()}`,
            fullName: app.fullName,
            email: app.email,
            phone: app.phone,
            city: app.city,
            occupation: app.occupation,
            skills: app.skills,
            availability: app.availability,
            joinedDate: new Date().toISOString().split("T")[0],
            status: "Active",
          };
          data.volunteers.unshift(newVol);

          const volStat = data.stats.find((s: ImpactStat) => s.id === "stat-3");
          if (volStat) volStat.value += 1;
        }
      }

      writeLocalDb(data);
      return true;
    }
  },

  deleteApplication: async (id: string): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const info = await d1.prepare("DELETE FROM volunteers WHERE id = ?").bind(id).run();
      return info.success;
    } else {
      const data = readLocalDb();
      const lengthBefore = data.applications.length;
      data.applications = data.applications.filter((a: VolunteerApplication) => a.id !== id);
      writeLocalDb(data);
      return data.applications.length < lengthBefore;
    }
  },

  // Volunteers
  getVolunteers: async (): Promise<Volunteer[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const { results } = await d1.prepare("SELECT * FROM volunteers WHERE status = 'Approved' ORDER BY created_at DESC").all();
      return results.map((r: any) => ({
        id: `vol-${r.id.split("-")[1] || r.id}`,
        fullName: r.fullName,
        email: r.email,
        phone: r.phone,
        city: r.city,
        occupation: r.occupation,
        skills: r.skills,
        availability: r.availability,
        joinedDate: r.created_at.split("T")[0],
        status: "Active",
      }));
    } else {
      return readLocalDb().volunteers;
    }
  },

  // Contact Inquiries & Partnership Requests
  getInquiries: async (): Promise<ContactRequest[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const { results } = await d1.prepare("SELECT * FROM contact_messages ORDER BY created_at DESC").all();
      return results.map((r: any) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone,
        organization: r.organization,
        message: r.message,
        inquiryType: r.inquiryType as any,
        status: r.status as any,
        submittedAt: r.created_at,
      }));
    } else {
      return readLocalDb().inquiries;
    }
  },

  addInquiry: async (inq: Omit<ContactRequest, "id" | "status" | "submittedAt">): Promise<ContactRequest> => {
    const d1 = getD1Binding();
    const id = `inq-${Date.now()}`;
    const submittedAt = new Date().toISOString();

    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      await d1.prepare("INSERT INTO contact_messages (id, name, email, phone, organization, message, inquiryType, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'Unread', ?)")
        .bind(id, inq.name, inq.email, inq.phone, inq.organization || "Individual", inq.message, inq.inquiryType, submittedAt)
        .run();
      return {
        ...inq,
        id,
        status: "Unread",
        submittedAt,
      };
    } else {
      const data = readLocalDb();
      const newInq: ContactRequest = {
        ...inq,
        id,
        status: "Unread",
        submittedAt,
      };
      data.inquiries.unshift(newInq);
      writeLocalDb(data);
      return newInq;
    }
  },

  updateInquiryStatus: async (id: string, status: "Read" | "Resolved"): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const info = await d1.prepare("UPDATE contact_messages SET status = ? WHERE id = ?").bind(status, id).run();
      return info.success;
    } else {
      const data = readLocalDb();
      const inqIndex = data.inquiries.findIndex((i: ContactRequest) => i.id === id);
      if (inqIndex === -1) return false;
      data.inquiries[inqIndex].status = status;
      writeLocalDb(data);
      return true;
    }
  },

  // Events
  getEvents: async (): Promise<Event[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const { results } = await d1.prepare("SELECT * FROM events ORDER BY eventDate DESC").all();
      return results.map((r: any) => ({
        id: r.id,
        title: r.title,
        slug: r.slug,
        description: r.description,
        eventType: r.eventType as any,
        eventDate: r.eventDate,
        startTime: r.startTime,
        endTime: r.endTime,
        venue: r.venue,
        city: r.city,
        organizer: r.organizer,
        bannerImage: r.bannerImage || "/images/logo.png",
        maxParticipants: r.maxParticipants,
        registeredCount: r.registeredCount,
        status: r.status as any,
        createdAt: r.created_at,
      }));
    } else {
      return readLocalDb().events;
    }
  },

  addEvent: async (event: Omit<Event, "id" | "registeredCount" | "createdAt" | "status">): Promise<Event> => {
    const d1 = getD1Binding();
    const id = `evt-${Date.now()}`;
    const createdAt = new Date().toISOString();

    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      await d1.prepare("INSERT INTO events (id, title, slug, description, eventType, eventDate, startTime, endTime, venue, city, organizer, bannerImage, maxParticipants, registeredCount, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'Upcoming', ?)")
        .bind(id, event.title, event.slug, event.description, event.eventType, event.eventDate, event.startTime, event.endTime, event.venue, event.city, event.organizer, event.bannerImage || "/images/logo.png", event.maxParticipants, createdAt)
        .run();
      return {
        ...event,
        id,
        registeredCount: 0,
        status: "Upcoming",
        createdAt,
      };
    } else {
      const data = readLocalDb();
      const newEvent: Event = {
        ...event,
        id,
        registeredCount: 0,
        status: "Upcoming",
        createdAt,
      };
      data.events.unshift(newEvent);
      writeLocalDb(data);
      return newEvent;
    }
  },

  registerForEvent: async (reg: Omit<EventRegistration, "id" | "registeredAt">): Promise<EventRegistration> => {
    const d1 = getD1Binding();
    const id = `reg-${Date.now()}`;
    const registeredAt = new Date().toISOString();

    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      
      // Check for duplicate registration
      const existing = await d1.prepare("SELECT id FROM event_registrations WHERE eventId = ? AND LOWER(email) = LOWER(?)")
        .bind(reg.eventId, reg.email)
        .first();
      
      if (existing) {
        throw new Error("DuplicateRegistration");
      }

      // Get Event Details
      const event = await d1.prepare("SELECT title FROM events WHERE id = ?").bind(reg.eventId).first();
      const eventTitle = event ? event.title : "Emergency Awareness Workshop";

      // Insert registration
      await d1.prepare("INSERT INTO event_registrations (id, eventId, fullName, email, phone, organization, registeredAt) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(id, reg.eventId, reg.fullName, reg.email, reg.phone, reg.organization || "Individual", registeredAt)
        .run();

      // Increment count on event
      await d1.prepare("UPDATE events SET registeredCount = registeredCount + 1 WHERE id = ?").bind(reg.eventId).run();

      // Increment dynamic stats for citizens reached
      await d1.prepare("UPDATE impact_stats SET value = value + 1 WHERE id = 'stat-1'").run();

      return {
        ...reg,
        id,
        eventTitle,
        registeredAt,
      };
    } else {
      const data = readLocalDb();
      
      // Check for duplicate registration
      const existing = data.registrations.some(
        (r: EventRegistration) =>
          r.eventId === reg.eventId && r.email.toLowerCase() === reg.email.toLowerCase()
      );
      
      if (existing) {
        throw new Error("DuplicateRegistration");
      }

      // Get Event Details
      const event = data.events.find((e: Event) => e.id === reg.eventId);
      const eventTitle = event ? event.title : "Emergency Awareness Workshop";

      const newReg: EventRegistration = {
        ...reg,
        id,
        eventTitle,
        registeredAt,
      };
      data.registrations.unshift(newReg);

      if (event) {
        event.registeredCount = (event.registeredCount || 0) + 1;
      }
      
      // Update Citizens Reached count
      const citizenStat = data.stats.find((s: ImpactStat) => s.id === "stat-1");
      if (citizenStat) citizenStat.value += 1;

      writeLocalDb(data);
      return newReg;
    }
  },

  getRegistrations: async (): Promise<EventRegistration[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      
      const { results } = await d1.prepare(`
        SELECT er.*, e.title as eventTitle 
        FROM event_registrations er
        JOIN events e ON er.eventId = e.id
        ORDER BY er.registeredAt DESC
      `).all();

      return results.map((r: any) => ({
        id: r.id,
        eventId: r.eventId,
        eventTitle: r.eventTitle,
        fullName: r.fullName,
        email: r.email,
        phone: r.phone,
        organization: r.organization,
        registeredAt: r.registeredAt,
      }));
    } else {
      return readLocalDb().registrations;
    }
  },

  // Stats
  getStats: async (): Promise<ImpactStat[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const { results } = await d1.prepare("SELECT * FROM impact_stats").all();
      if (results && results.length > 0) {
        return results.map((r: any) => ({
          id: r.id,
          name: r.name,
          value: Number(r.value),
          suffix: r.suffix || "",
          iconName: r.iconName || "Heart",
        }));
      }
      return defaultData.stats;
    } else {
      return readLocalDb().stats;
    }
  },

  updateStats: async (statsToUpdate: { id: string; value: number }[]): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      
      for (const update of statsToUpdate) {
        await d1.prepare("UPDATE impact_stats SET value = ? WHERE id = ?")
          .bind(update.value, update.id)
          .run();
      }
      return true;
    } else {
      const data = readLocalDb();
      statsToUpdate.forEach((update) => {
        const stat = data.stats.find((s: ImpactStat) => s.id === update.id);
        if (stat) {
          stat.value = update.value;
        }
      });
      writeLocalDb(data);
      return true;
    }
  },

  // Blog Posts
  getBlogPosts: async (): Promise<BlogPost[]> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      // Join with users to fetch author name and profile
      const { results } = await d1.prepare(`
        SELECT bp.*, u.name as authorName, u.profile_image as authorProfileImage
        FROM blog_posts bp
        LEFT JOIN users u ON bp.author_id = u.id
        ORDER BY bp.published_at DESC, bp.created_at DESC
      `).all();

      return results.map((r: any) => ({
        id: r.id,
        title: r.title,
        slug: r.slug,
        category: r.category || "Editorials",
        excerpt: r.excerpt || "",
        content: r.content,
        featuredImage: r.featured_image || "/images/logo.png",
        status: r.status as any,
        authorId: r.author_id,
        authorName: r.authorName || "Pradeep Joshi",
        publishedAt: r.published_at || r.created_at,
        createdAt: r.created_at,
      }));
    } else {
      const data = readLocalDb();
      const posts = data.blogPosts || [];
      // Hydrate author names
      return posts.map((post: BlogPost) => {
        const author = (data.users || []).find((u: User) => u.id === post.authorId);
        return {
          ...post,
          authorName: author ? author.name : "Pradeep Joshi",
        };
      });
    }
  },

  getBlogPostBySlug: async (slug: string): Promise<BlogPost | null> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const result = await d1.prepare(`
        SELECT bp.*, u.name as authorName, u.profile_image as authorProfileImage
        FROM blog_posts bp
        LEFT JOIN users u ON bp.author_id = u.id
        WHERE bp.slug = ?
      `).bind(slug).first();

      if (!result) return null;
      return {
        id: result.id,
        title: result.title,
        slug: result.slug,
        category: result.category || "Editorials",
        excerpt: result.excerpt || "",
        content: result.content,
        featuredImage: result.featured_image || "/images/logo.png",
        status: result.status as any,
        authorId: result.author_id,
        authorName: result.authorName || "Pradeep Joshi",
        publishedAt: result.published_at || result.created_at,
        createdAt: result.created_at,
      };
    } else {
      const data = readLocalDb();
      const posts = data.blogPosts || [];
      const post = posts.find((p: BlogPost) => p.slug === slug);
      if (!post) return null;
      const author = (data.users || []).find((u: User) => u.id === post.authorId);
      return {
        ...post,
        authorName: author ? author.name : "Pradeep Joshi",
      };
    }
  },

  addBlogPost: async (post: Omit<BlogPost, "id" | "publishedAt" | "createdAt">): Promise<BlogPost> => {
    const d1 = getD1Binding();
    const id = `post-${Date.now()}`;
    const createdAt = new Date().toISOString();
    const publishedAt = post.status === "Published" ? createdAt : "";

    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      await d1.prepare(`
        INSERT INTO blog_posts (id, title, slug, category, excerpt, content, featured_image, status, author_id, published_at, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(id, post.title, post.slug, post.category || "Editorials", post.excerpt, post.content, post.featuredImage, post.status, post.authorId || "usr-admin", publishedAt, createdAt)
        .run();

      return {
        ...post,
        id,
        publishedAt,
        createdAt,
      };
    } else {
      const data = readLocalDb();
      if (!data.blogPosts) data.blogPosts = [];
      const newPost: BlogPost = {
        ...post,
        id,
        publishedAt,
        createdAt,
      };
      data.blogPosts.unshift(newPost);
      writeLocalDb(data);
      return newPost;
    }
  },

  updateBlogPost: async (id: string, post: Partial<BlogPost>): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      
      const fieldsToUpdate: string[] = [];
      const values: any[] = [];

      if (post.title !== undefined) { fieldsToUpdate.push("title = ?"); values.push(post.title); }
      if (post.slug !== undefined) { fieldsToUpdate.push("slug = ?"); values.push(post.slug); }
      if (post.category !== undefined) { fieldsToUpdate.push("category = ?"); values.push(post.category); }
      if (post.excerpt !== undefined) { fieldsToUpdate.push("excerpt = ?"); values.push(post.excerpt); }
      if (post.content !== undefined) { fieldsToUpdate.push("content = ?"); values.push(post.content); }
      if (post.featuredImage !== undefined) { fieldsToUpdate.push("featured_image = ?"); values.push(post.featuredImage); }
      if (post.status !== undefined) { 
        fieldsToUpdate.push("status = ?"); 
        values.push(post.status);
        if (post.status === "Published") {
          fieldsToUpdate.push("published_at = ?");
          values.push(new Date().toISOString());
        }
      }
      if (post.authorId !== undefined) { fieldsToUpdate.push("author_id = ?"); values.push(post.authorId); }

      if (fieldsToUpdate.length === 0) return true;

      values.push(id);
      const query = `UPDATE blog_posts SET ${fieldsToUpdate.join(", ")} WHERE id = ?`;
      const info = await d1.prepare(query).bind(...values).run();
      return info.success;
    } else {
      const data = readLocalDb();
      if (!data.blogPosts) return false;
      const index = data.blogPosts.findIndex((p: BlogPost) => p.id === id);
      if (index === -1) return false;

      const current = data.blogPosts[index];
      const updated = {
        ...current,
        ...post,
      };

      if (post.status === "Published" && current.status !== "Published") {
        updated.publishedAt = new Date().toISOString();
      }

      data.blogPosts[index] = updated;
      writeLocalDb(data);
      return true;
    }
  },

  deleteBlogPost: async (id: string): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      const info = await d1.prepare("DELETE FROM blog_posts WHERE id = ?").bind(id).run();
      return info.success;
    } else {
      const data = readLocalDb();
      if (!data.blogPosts) return false;
      const lenBefore = data.blogPosts.length;
      data.blogPosts = data.blogPosts.filter((p: BlogPost) => p.id !== id);
      writeLocalDb(data);
      return data.blogPosts.length < lenBefore;
    }
  },

  addNewsletterSubscriber: async (email: string): Promise<boolean> => {
    const d1 = getD1Binding();
    if (d1) {
      if (!d1Initialized) { await initializeD1(d1); d1Initialized = true; }
      try {
        await d1.prepare("INSERT INTO newsletter_subscribers (email) VALUES (?)").bind(email).run();
        return true;
      } catch (err: any) {
        if (err.message && (err.message.includes("UNIQUE") || err.message.includes("constraint failed"))) {
          return true; // Already subscribed, return true
        }
        throw err;
      }
    } else {
      const data = readLocalDb();
      if (!data.subscribers) data.subscribers = [];
      const normalizedEmail = email.toLowerCase().trim();
      if (!data.subscribers.includes(normalizedEmail)) {
        data.subscribers.push(normalizedEmail);
        writeLocalDb(data);
      }
      return true;
    }
  }
};
