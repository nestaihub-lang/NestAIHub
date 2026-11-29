import { supabase } from "./supabase";

// Replace with the UID of the admin user you created in Supabase
const ADMIN_UID = "YOUR_ADMIN_UID";

export async function requireAdmin(): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    if (typeof window !== "undefined") {
      window.location.href = "/admin/login";
    }
    return false;
  }

  if (session.user.id !== ADMIN_UID) {
    if (typeof window !== "undefined") {
      window.location.href = "/admin/login";
    }
    return false;
  }

  return true;
}
