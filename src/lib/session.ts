import { cookies } from "next/headers";

const COOKIE_NAME = "sinif_profil_id";

export async function getProfileId(): Promise<string | null> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value ?? null;
}

export async function setProfileCookie(profileId: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, profileId, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });
}

export async function clearProfileCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
