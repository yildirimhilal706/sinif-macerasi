import type { Subject, Teacher } from "@/lib/content";

export function TeacherPortrait({
  teacher,
  variant,
  size = 140,
}: {
  teacher: Teacher;
  variant: Subject["slug"];
  size?: number;
}) {
  return (
    <svg viewBox="0 0 140 160" width={size} height={(size * 160) / 140} role="img" aria-label={teacher.name}>
      {/* body / outfit */}
      <path d="M20 158 C20 118 40 100 70 100 C100 100 120 118 120 158 Z" fill={teacher.outfit} />

      {variant === "matematik" && (
        <path d="M28 158 C28 122 46 106 70 106 C94 106 112 122 112 158 Z" fill="#ffffff" opacity="0.85" />
      )}

      {variant === "resim" && (
        <>
          <circle cx="45" cy="128" r="5" fill="#ffb703" />
          <circle cx="65" cy="140" r="5" fill="#e63946" />
          <circle cx="90" cy="130" r="5" fill="#2a9d8f" />
          <circle cx="100" cy="150" r="5" fill="#457b9d" />
        </>
      )}

      {variant === "beden" && <rect x="30" y="140" width="80" height="18" fill="#ffffff" opacity="0.9" />}

      {variant === "ingilizce" && (
        <>
          <rect x="20" y="126" width="100" height="9" fill={teacher.accent} opacity="0.85" />
          <rect x="20" y="144" width="100" height="9" fill={teacher.accent} opacity="0.85" />
        </>
      )}

      {/* neck */}
      <rect x="60" y="80" width="20" height="24" fill={teacher.skin} />

      {/* head */}
      <circle cx="70" cy="58" r="34" fill={teacher.skin} />

      {/* eyes */}
      <circle cx="58" cy="58" r="3.4" fill="#2b2b2b" />
      <circle cx="82" cy="58" r="3.4" fill="#2b2b2b" />

      {/* smile */}
      <path d="M56 70 Q70 80 84 70" stroke="#2b2b2b" strokeWidth="2.6" fill="none" strokeLinecap="round" />

      {/* hair variants */}
      {variant === "resim" && (
        <path
          d="M32 55 C32 20 48 6 70 6 C92 6 108 20 108 55 L108 100 C100 90 96 60 96 60 L92 40 L48 40 L44 60 C44 60 40 90 32 100 Z"
          fill={teacher.hair}
        />
      )}
      {variant === "matematik" && (
        <g fill={teacher.hair}>
          <circle cx="40" cy="40" r="9" />
          <circle cx="52" cy="26" r="10" />
          <circle cx="68" cy="20" r="11" />
          <circle cx="84" cy="24" r="10" />
          <circle cx="98" cy="38" r="9" />
        </g>
      )}
      {variant === "turkce" && (
        <g fill={teacher.hair}>
          <circle cx="42" cy="42" r="8" />
          <circle cx="52" cy="28" r="9" />
          <circle cx="68" cy="22" r="10" />
          <circle cx="86" cy="28" r="9" />
          <circle cx="96" cy="42" r="8" />
        </g>
      )}
      {variant === "beden" && (
        <path
          d="M36 46 C36 22 50 12 70 12 C90 12 104 22 104 46 C104 38 96 34 88 34 C82 34 78 30 70 30 C62 30 58 34 52 34 C44 34 36 38 36 46 Z"
          fill={teacher.hair}
        />
      )}
      {variant === "ingilizce" && (
        <path
          d="M34 48 C34 20 50 8 70 8 C90 8 106 20 106 48 L106 38 C106 38 96 42 70 42 C44 42 34 38 34 38 Z"
          fill={teacher.hair}
        />
      )}

      {/* glasses for math teacher */}
      {variant === "matematik" && (
        <g stroke="#2b2b2b" strokeWidth="2" fill="none">
          <circle cx="58" cy="58" r="8" />
          <circle cx="82" cy="58" r="8" />
          <line x1="66" y1="58" x2="74" y2="58" />
        </g>
      )}

      {/* round glasses for English teacher */}
      {variant === "ingilizce" && (
        <g stroke="#2b2b2b" strokeWidth="2" fill="none">
          <circle cx="58" cy="58" r="9" />
          <circle cx="82" cy="58" r="9" />
          <line x1="67" y1="58" x2="73" y2="58" />
        </g>
      )}

      {/* accent details */}
      <circle cx="70" cy="150" r="0" fill={teacher.accent} />
    </svg>
  );
}
