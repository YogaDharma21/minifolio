import Image from "next/image";

export type SubBrandId = "netflix" | "spotify" | "chatgpt" | "icloud" | "steam";

const meta: Record<SubBrandId, { bg: string; icon: string; label: string }> = {
  netflix: { bg: "bg-[#E50914]", icon: "/icons/netflix.svg", label: "Netflix" },
  spotify: { bg: "bg-[#1DB954]", icon: "/icons/spotify.svg", label: "Spotify" },
  chatgpt: { bg: "bg-[#10A37F]", icon: "/icons/openai.svg", label: "ChatGPT Plus" },
  icloud: { bg: "bg-[#0A84FF]", icon: "/icons/icloud.svg", label: "iCloud+" },
  steam: { bg: "bg-[#6E6E6E]", icon: "/icons/steam.svg", label: "Steam" },
};

export function SubBrandIcon({
  id,
  size = 32,
  tileClassName,
}: {
  id: SubBrandId;
  size?: number;
  tileClassName?: string;
}) {
  const m = meta[id];
  const dim =
    tileClassName ??
    (size <= 16 ? "h-4 w-4 rounded" : size <= 20 ? "h-5 w-5 rounded-md" : "h-8 w-8 rounded-lg");
  const inner = size <= 16 ? 10 : size <= 20 ? 12 : 16;
  if (tileClassName) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center ${m.bg} ${dim}`}
        title={m.label}
      >
        <Image
          src={m.icon}
          alt={`${m.label} logo`}
          width={24}
          height={24}
          className="h-[62%] w-[62%]"
          loading="lazy"
        />
      </span>
    );
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center ${m.bg} ${dim}`}
      title={m.label}
    >
      <Image src={m.icon} alt={`${m.label} logo`} width={inner} height={inner} style={{ width: inner, height: inner }} loading="lazy" />
    </span>
  );
}

export function subBrandMeta(id: SubBrandId) {
  return meta[id];
}
