import { ProfileForm } from "./ProfileForm";

export default function ProfilPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 px-4 py-12">
      <div className="mb-6 text-center">
        <h1 className="text-4xl font-extrabold text-orange-950 sm:text-5xl">🎒 Sınıf Macerası</h1>
        <p className="mt-2 text-lg text-orange-900/70">Öğrenmeye hazır mısın?</p>
      </div>
      <ProfileForm />
    </div>
  );
}
