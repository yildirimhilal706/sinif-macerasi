"use client";

import { useActionState, useState } from "react";
import { AvatarPicker } from "@/components/AvatarPicker";
import { createProfile, loginWithUsername, type CreateProfileState, type LoginState } from "./actions";

const initialCreateState: CreateProfileState = { error: null };
const initialLoginState: LoginState = { error: null };

export function ProfileForm() {
  const [mode, setMode] = useState<"new" | "login">("new");
  const [createState, createAction, creating] = useActionState(createProfile, initialCreateState);
  const [loginState, loginAction, loggingIn] = useActionState(loginWithUsername, initialLoginState);

  return (
    <div className="w-full max-w-2xl animate-pop">
      <div className="mb-6 flex justify-center gap-2">
        <button
          type="button"
          onClick={() => setMode("new")}
          className={`rounded-full px-5 py-2 font-semibold transition-colors cursor-pointer ${
            mode === "new" ? "bg-orange-500 text-white" : "bg-white/70 text-orange-900 hover:bg-white"
          }`}
        >
          Yeni Profil Oluştur
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`rounded-full px-5 py-2 font-semibold transition-colors cursor-pointer ${
            mode === "login" ? "bg-orange-500 text-white" : "bg-white/70 text-orange-900 hover:bg-white"
          }`}
        >
          Profilim Var, Giriş Yap
        </button>
      </div>

      {mode === "new" ? (
        <form action={createAction} className="rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur sm:p-8">
          <h2 className="mb-1 text-2xl font-bold text-orange-950">Sınıfa Katıl!</h2>
          <p className="mb-6 text-orange-900/70">Adını yaz, bir kullanıcı adı seç ve kendine bir avatar bul.</p>

          <label className="mb-4 block">
            <span className="mb-1 block text-sm font-semibold text-orange-900">Ad Soyad</span>
            <input
              name="fullName"
              type="text"
              required
              maxLength={40}
              placeholder="Örn. Ayşe Yılmaz"
              className="w-full rounded-xl border-2 border-orange-200 bg-white px-4 py-2.5 text-lg outline-none focus:border-orange-400"
            />
          </label>

          <label className="mb-4 block">
            <span className="mb-1 block text-sm font-semibold text-orange-900">Kullanıcı Adı</span>
            <input
              name="username"
              type="text"
              required
              minLength={3}
              maxLength={16}
              pattern="[a-zA-Z0-9_]+"
              placeholder="Örn. ayse_2015"
              className="w-full rounded-xl border-2 border-orange-200 bg-white px-4 py-2.5 text-lg outline-none focus:border-orange-400"
            />
            <span className="mt-1 block text-xs text-orange-900/60">
              3-16 karakter, sadece harf/rakam/alt çizgi. Her kullanıcı adı tektir.
            </span>
          </label>

          <div className="mb-6">
            <span className="mb-2 block text-sm font-semibold text-orange-900">Avatarını Seç</span>
            <AvatarPicker />
          </div>

          {createState.error && (
            <p className="mb-4 rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700">
              {createState.error}
            </p>
          )}

          <button
            type="submit"
            disabled={creating}
            className="w-full cursor-pointer rounded-xl bg-orange-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {creating ? "Oluşturuluyor..." : "Sınıfa Gir"}
          </button>
        </form>
      ) : (
        <form action={loginAction} className="rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur sm:p-8">
          <h2 className="mb-1 text-2xl font-bold text-orange-950">Tekrar Hoş Geldin!</h2>
          <p className="mb-6 text-orange-900/70">Daha önce oluşturduğun kullanıcı adını yaz.</p>

          <label className="mb-6 block">
            <span className="mb-1 block text-sm font-semibold text-orange-900">Kullanıcı Adı</span>
            <input
              name="username"
              type="text"
              required
              placeholder="Örn. ayse_2015"
              className="w-full rounded-xl border-2 border-orange-200 bg-white px-4 py-2.5 text-lg outline-none focus:border-orange-400"
            />
          </label>

          {loginState.error && (
            <p className="mb-4 rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700">
              {loginState.error}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full cursor-pointer rounded-xl bg-orange-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {loggingIn ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
        </form>
      )}
    </div>
  );
}
