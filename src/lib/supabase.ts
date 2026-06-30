import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || "";

if (!supabaseUrl) {
  console.warn("SUPABASE_URL is missing. Database queries will fail.");
}
if (!supabaseKey) {
  console.warn("SUPABASE secret or publishable key is missing. Database queries will fail.");
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false
  }
});
