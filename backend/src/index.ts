import { Hono } from "hono";
import { cors } from "hono/cors";

type Bindings = {
  DB: D1Database;
  ASSETS_BUCKET: R2Bucket;
  ALLOWED_ORIGIN: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use("*", async (c, next) => {
  const origin = c.env.ALLOWED_ORIGIN || "*";
  const corsMiddleware = cors({
    origin: origin,
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  });
  return corsMiddleware(c, next);
});

// GET /api/volunteers
app.get("/api/volunteers", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM volunteers ORDER BY created_at DESC").all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// POST /api/volunteers (Apply)
app.post("/api/volunteers", async (c) => {
  try {
    const body = await c.req.json();
    const id = `app-${Date.now()}`;
    const { fullName, email, phone, city, age, occupation, skills, motivation, availability } = body;
    
    if (!fullName || !email || !phone || !city) {
      return c.json({ success: false, error: "Missing required fields" }, 400);
    }

    await c.env.DB.prepare(`
      INSERT INTO volunteers (id, fullName, email, phone, city, age, occupation, skills, motivation, availability, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', CURRENT_TIMESTAMP)
    `).bind(id, fullName, email, phone, city, Number(age || 0), occupation || "", skills || "", motivation || "", availability || "")
      .run();

    return c.json({ success: true, data: { id, fullName, email, status: "Pending" } });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// PUT /api/volunteers/:id (Approve/Reject)
app.put("/api/volunteers/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const { status } = await c.req.json();
    
    if (status !== "Approved" && status !== "Rejected") {
      return c.json({ success: false, error: "Invalid status" }, 400);
    }

    await c.env.DB.prepare("UPDATE volunteers SET status = ? WHERE id = ?").bind(status, id).run();
    
    if (status === "Approved") {
      await c.env.DB.prepare("UPDATE impact_stats SET value = value + 1 WHERE id = 'stat-3'").run();
    }

    return c.json({ success: true, message: `Application ${status.toLowerCase()} successfully` });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// DELETE /api/volunteers/:id
app.delete("/api/volunteers/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await c.env.DB.prepare("DELETE FROM volunteers WHERE id = ?").bind(id).run();
    return c.json({ success: true, message: "Application deleted successfully" });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// GET /api/events
app.get("/api/events", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM events ORDER BY eventDate DESC").all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// POST /api/events
app.post("/api/events", async (c) => {
  try {
    const body = await c.req.json();
    const id = `evt-${Date.now()}`;
    const { title, slug, description, eventType, eventDate, startTime, endTime, venue, city, organizer, bannerImage, maxParticipants } = body;

    if (!title || !slug || !description || !eventDate) {
      return c.json({ success: false, error: "Missing required fields" }, 400);
    }

    await c.env.DB.prepare(`
      INSERT INTO events (id, title, slug, description, eventType, eventDate, startTime, endTime, venue, city, organizer, bannerImage, maxParticipants, registeredCount, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'Upcoming', CURRENT_TIMESTAMP)
    `).bind(id, title, slug, description, eventType || "Workshop", eventDate, startTime || "", endTime || "", venue || "", city || "", organizer || "", bannerImage || "", Number(maxParticipants || 100))
      .run();

    return c.json({ success: true, data: { id, title, slug } });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// GET /api/events/register (Registrations)
app.get("/api/events/register", async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT er.*, e.title as eventTitle
      FROM event_registrations er
      JOIN events e ON er.eventId = e.id
      ORDER BY er.registeredAt DESC
    `).all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// POST /api/events/register
app.post("/api/events/register", async (c) => {
  try {
    const body = await c.req.json();
    const id = `reg-${Date.now()}`;
    const { eventId, fullName, email, phone, organization } = body;

    if (!eventId || !fullName || !email || !phone) {
      return c.json({ success: false, error: "Missing required fields" }, 400);
    }

    await c.env.DB.prepare(`
      INSERT INTO event_registrations (id, eventId, fullName, email, phone, organization, registeredAt)
      VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).bind(id, eventId, fullName, email, phone, organization || "")
      .run();

    await c.env.DB.prepare("UPDATE events SET registeredCount = registeredCount + 1 WHERE id = ?").bind(eventId).run();
    await c.env.DB.prepare("UPDATE impact_stats SET value = value + 1 WHERE id = 'stat-1'").run();

    return c.json({ success: true, data: { id, eventId, fullName } });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// GET /api/contact (Inquiries)
app.get("/api/contact", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM contact_messages ORDER BY created_at DESC").all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// POST /api/contact
app.post("/api/contact", async (c) => {
  try {
    const body = await c.req.json();
    const id = `inq-${Date.now()}`;
    const { name, email, phone, organization, message, inquiryType } = body;

    if (!name || !email || !phone || !message) {
      return c.json({ success: false, error: "Missing required fields" }, 400);
    }

    await c.env.DB.prepare(`
      INSERT INTO contact_messages (id, name, email, phone, organization, message, inquiryType, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'Unread', CURRENT_TIMESTAMP)
    `).bind(id, name, email, phone, organization || "", message, inquiryType || "General")
      .run();

    return c.json({ success: true, data: { id, name, email } });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// GET /api/stats
app.get("/api/stats", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM impact_stats").all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// POST /api/stats
app.post("/api/stats", async (c) => {
  try {
    const { stats } = await c.req.json();
    if (!Array.isArray(stats)) {
      return c.json({ success: false, error: "Invalid stats array" }, 400);
    }

    for (const item of stats) {
      await c.env.DB.prepare("UPDATE impact_stats SET value = ? WHERE id = ?").bind(item.value, item.id).run();
    }

    return c.json({ success: true, message: "Stats updated successfully" });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// GET /api/blog (Posts list)
app.get("/api/blog", async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT bp.*, u.name as authorName, u.profile_image as authorProfileImage
      FROM blog_posts bp
      LEFT JOIN users u ON bp.author_id = u.id
      ORDER BY bp.published_at DESC, bp.created_at DESC
    `).all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// POST /api/blog (Create post)
app.post("/api/blog", async (c) => {
  try {
    const body = await c.req.json();
    const id = `post-${Date.now()}`;
    const { title, slug, category, excerpt, content, featuredImage, status, authorId } = body;

    if (!title || !slug || !content) {
      return c.json({ success: false, error: "Missing required fields" }, 400);
    }

    const publishedAt = status === "Published" ? new Date().toISOString() : "";

    await c.env.DB.prepare(`
      INSERT INTO blog_posts (id, title, slug, category, excerpt, content, featured_image, status, author_id, published_at, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).bind(id, title, slug, category || "Editorials", excerpt || "", content, featuredImage || "", status || "Draft", authorId || "usr-admin", publishedAt)
      .run();

    return c.json({ success: true, data: { id, title, slug } });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// PUT /api/blog/:id (Update post)
app.put("/api/blog/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { title, slug, category, excerpt, content, featuredImage, status } = body;

    const fieldsToUpdate: string[] = [];
    const values: any[] = [];

    if (title !== undefined) { fieldsToUpdate.push("title = ?"); values.push(title); }
    if (slug !== undefined) { fieldsToUpdate.push("slug = ?"); values.push(slug); }
    if (category !== undefined) { fieldsToUpdate.push("category = ?"); values.push(category); }
    if (excerpt !== undefined) { fieldsToUpdate.push("excerpt = ?"); values.push(excerpt); }
    if (content !== undefined) { fieldsToUpdate.push("content = ?"); values.push(content); }
    if (featuredImage !== undefined) { fieldsToUpdate.push("featured_image = ?"); values.push(featuredImage); }
    if (status !== undefined) { 
      fieldsToUpdate.push("status = ?"); 
      values.push(status);
      if (status === "Published") {
        fieldsToUpdate.push("published_at = ?");
        values.push(new Date().toISOString());
      }
    }

    if (fieldsToUpdate.length > 0) {
      values.push(id);
      const query = `UPDATE blog_posts SET ${fieldsToUpdate.join(", ")} WHERE id = ?`;
      await c.env.DB.prepare(query).bind(...values).run();
    }

    return c.json({ success: true, message: "Blog post updated successfully" });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// DELETE /api/blog/:id
app.delete("/api/blog/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await c.env.DB.prepare("DELETE FROM blog_posts WHERE id = ?").bind(id).run();
    return c.json({ success: true, message: "Blog post deleted successfully" });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// GET /api/blog/:slug (Single post by slug)
app.get("/api/blog/:slug", async (c) => {
  try {
    const slug = c.req.param("slug");
    const result = await c.env.DB.prepare(`
      SELECT bp.*, u.name as authorName, u.profile_image as authorProfileImage
      FROM blog_posts bp
      LEFT JOIN users u ON bp.author_id = u.id
      WHERE bp.slug = ?
    `).bind(slug).first();

    if (!result) {
      return c.json({ success: false, error: "Blog post not found" }, 404);
    }

    return c.json({ success: true, data: result });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

export default app;
