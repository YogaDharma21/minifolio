import Image from "next/image";

const items = [
  { name: "Laravel", src: "/icons/laravel.svg" },
  { name: "Next.js", src: "/icons/nextjs.svg" },
  { name: "NestJS", src: "/icons/nestjs.svg" },
  { name: "Expo", src: "/icons/expo.svg" },
  { name: "Python", src: "/icons/python.svg" },
];

export function TechStack() {
  return (
    <div className="mt-8">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">
        Tech I use
      </p>
      <ul className="mt-4 flex flex-wrap items-center gap-5">
        {items.map((item) => (
          <li key={item.name} className="group relative">
            <span title={item.name} className="block p-1">
              <Image
                src={item.src}
                alt={`${item.name} icon`}
                width={26}
                height={26}
                className="opacity-60 transition-opacity group-hover:opacity-100"
              />
            </span>
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 text-xs text-foreground opacity-0 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] transition-opacity group-hover:opacity-100">
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
