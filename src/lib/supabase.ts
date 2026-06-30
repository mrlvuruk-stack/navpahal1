import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "https://placeholder-url.supabase.co";
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || "placeholder-key";

if (!process.env.SUPABASE_URL) {
  console.warn("SUPABASE_URL is missing. Database queries will fail in runtime if not set.");
}
if (!process.env.SUPABASE_SECRET_KEY && !process.env.SUPABASE_PUBLISHABLE_KEY) {
  console.warn("SUPABASE credentials are missing. Database queries will fail in runtime if not set.");
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false
  }
});
