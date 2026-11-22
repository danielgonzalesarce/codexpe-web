import { SocialIcon } from "@/components/icons/SocialIcons";
import { socialLinks } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const links = [
  { id: "whatsapp" as const, label: "WhatsApp", url: getWhatsAppUrl() },
  ...socialLinks,
];

type SocialLinksProps = {
  className?: string;
  tone?: "light" | "dark";
  size?: "sm" | "md";
  layout?: "icons" | "list";
};

export function SocialLinks({
  className = "",
  tone = "light",
  size = "md",
  layout = "icons",
}: SocialLinksProps) {
  if (links.length === 0) return null;

  const iconSize = size === "sm" ? 16 : 18;
  const buttonSize =
    size === "sm" ? "h-9 w-9" : "h-11 w-11";

  if (layout === "list") {
    return (
      <ul className={`space-y-1 ${className}`}>
        {links.map((item) => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-3 rounded-xl px-1 text-sm font-medium text-text transition-colors hover:text-primary"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white">
                <SocialIcon id={item.id} size={16} tone={tone} />
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  const hover =
    tone === "dark"
      ? "border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
      : "border-border/80 hover:border-border hover:bg-white";

  return (
    <ul className={`flex items-center gap-0.5 sm:gap-1 ${className}`}>
      {links.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={`inline-flex ${buttonSize} items-center justify-center rounded-full border transition-colors ${hover}`}
          >
            <SocialIcon id={item.id} size={iconSize} tone={tone} />
          </a>
        </li>
      ))}
    </ul>
  );
}
