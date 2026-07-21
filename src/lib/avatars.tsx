export type AvatarDef = {
  id: string;
  skin: string;
  hair: string;
  hairStyle: "short" | "long" | "curly" | "bun" | "spiky";
  top: string;
};

export const AVATARS: AvatarDef[] = [
  { id: "avatar-1", skin: "#f1c27d", hair: "#3b2417", hairStyle: "short", top: "#e63946" },
  { id: "avatar-2", skin: "#8d5524", hair: "#111111", hairStyle: "curly", top: "#2a9d8f" },
  { id: "avatar-3", skin: "#ffdbac", hair: "#a5622a", hairStyle: "long", top: "#f4a261" },
  { id: "avatar-4", skin: "#c68642", hair: "#1c1c1c", hairStyle: "bun", top: "#457b9d" },
  { id: "avatar-5", skin: "#ffe0bd", hair: "#d62828", hairStyle: "spiky", top: "#ffb703" },
  { id: "avatar-6", skin: "#8d5524", hair: "#2b1b0e", hairStyle: "short", top: "#6a4c93" },
  { id: "avatar-7", skin: "#f1c27d", hair: "#5c3d2e", hairStyle: "long", top: "#219ebc" },
  { id: "avatar-8", skin: "#ffdbac", hair: "#111111", hairStyle: "spiky", top: "#ef476f" },
];

function HairPath({ style, color }: { style: AvatarDef["hairStyle"]; color: string }) {
  switch (style) {
    case "long":
      return (
        <path
          d="M20 45 C20 20 34 8 50 8 C66 8 80 20 80 45 L80 78 L68 78 L68 50 C68 50 66 62 62 62 L62 42 L38 42 L38 62 C34 62 32 50 32 50 L32 78 L20 78 Z"
          fill={color}
        />
      );
    case "curly":
      return (
        <g fill={color}>
          <circle cx="28" cy="28" r="10" />
          <circle cx="40" cy="18" r="11" />
          <circle cx="55" cy="15" r="12" />
          <circle cx="70" cy="20" r="10" />
          <circle cx="78" cy="34" r="9" />
        </g>
      );
    case "bun":
      return (
        <g fill={color}>
          <path d="M22 46 C22 20 35 9 50 9 C65 9 78 20 78 46 L78 40 L22 40 Z" />
          <circle cx="50" cy="6" r="9" />
        </g>
      );
    case "spiky":
      return (
        <path
          d="M18 42 L26 14 L36 30 L44 8 L50 28 L58 8 L64 30 L74 14 L82 42 C82 20 68 8 50 8 C32 8 18 20 18 42 Z"
          fill={color}
        />
      );
    default:
      return (
        <path
          d="M20 44 C20 19 33 8 50 8 C67 8 80 19 80 44 L80 34 C80 34 70 40 50 40 C30 40 20 34 20 34 Z"
          fill={color}
        />
      );
  }
}

export function Avatar({ def, size = 72 }: { def: AvatarDef; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="avatar">
      <circle cx="50" cy="50" r="48" fill="var(--avatar-bg, #fef3e2)" />
      <path d="M20 95 C20 72 33 62 50 62 C67 62 80 72 80 95 Z" fill={def.top} />
      <circle cx="50" cy="46" r="26" fill={def.skin} />
      <circle cx="41" cy="46" r="2.6" fill="#2b2b2b" />
      <circle cx="59" cy="46" r="2.6" fill="#2b2b2b" />
      <path d="M42 57 Q50 62 58 57" stroke="#2b2b2b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <HairPath style={def.hairStyle} color={def.hair} />
    </svg>
  );
}

export function getAvatar(id: string): AvatarDef {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}
