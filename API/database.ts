import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://impcddadycbjtuyaudii.supabase.co";
const supabaseKey = process.env.SUPABASE_KEY;

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default supabase;
