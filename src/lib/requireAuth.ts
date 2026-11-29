import { supabase } from "./supabase";
export const ADMIN_UID = "00b88ed5-aac4-4e3e-b881-6877ebe2d016";
export async function isAdmin(): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();
  return !!session && session.user.id === ADMIN_UID;
}
