import { createClient } from "@supabase/supabase-js";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// If the .env values are missing, supabase is null and the screen shows a message instead of crashing
export const supabase = url && key ? createClient(url, key) : null;
