"use server";

import { prisma } from "@/lib/prisma";
import { setProfileCookie } from "@/lib/session";
import { redirect } from "next/navigation";

const USERNAME_RE = /^[a-zA-Z0-9_]{3,16}$/;

export type CreateProfileState = {
  error: string | null;
};

export async function checkUsernameAvailable(username: string): Promise<boolean> {
  const trimmed = username.trim().toLowerCase();
  if (!USERNAME_RE.test(trimmed)) return false;
  const existing = await prisma.profile.findUnique({ where: { username: trimmed } });
  return !existing;
}

export async function createProfile(
  _prevState: CreateProfileState,
  formData: FormData
): Promise<CreateProfileState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const avatarId = String(formData.get("avatarId") ?? "").trim();

  if (fullName.length < 2) {
    return { error: "Lütfen ad soyad gir." };
  }
  if (!USERNAME_RE.test(username)) {
    return { error: "Kullanıcı adı 3-16 karakter olmalı ve sadece harf, rakam, alt çizgi içermeli." };
  }
  if (!avatarId) {
    return { error: "Lütfen bir avatar seç." };
  }

  const existing = await prisma.profile.findUnique({ where: { username } });
  if (existing) {
    return { error: "Bu kullanıcı adı zaten alınmış, başka bir tane dene." };
  }

  const profile = await prisma.profile.create({
    data: { fullName, username, avatarId },
  });

  await setProfileCookie(profile.id);
  redirect("/sinif");
}

export type LoginState = {
  error: string | null;
};

export async function loginWithUsername(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim().toLowerCase();

  const profile = await prisma.profile.findUnique({ where: { username } });
  if (!profile) {
    return { error: "Bu kullanıcı adıyla bir profil bulunamadı." };
  }

  await setProfileCookie(profile.id);
  redirect("/sinif");
}
