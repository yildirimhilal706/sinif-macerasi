"use server";

import { redirect } from "next/navigation";
import { clearProfileCookie } from "@/lib/session";

export async function logout() {
  await clearProfileCookie();
  redirect("/profil");
}
