import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";

/** Shina's founder-brand profiles, shown in the site footers. */
export const socialProfiles = [
  { href: "https://www.youtube.com/@ShinaSalako1", label: "YouTube", icon: faYoutube },
  { href: "https://www.facebook.com/profile.php?id=61550340899204", label: "Facebook", icon: faFacebookF },
  { href: "https://www.instagram.com/realshina_salako/", label: "Instagram", icon: faInstagram },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-2.5">
      {socialProfiles.map((s) => (
        <a
          key={s.href}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Shina Salako on ${s.label}`}
          className="inline-flex items-center justify-center rounded-full border-0 transition-colors hover:!bg-[var(--amber)]"
          style={{ width: 36, height: 36, background: "rgba(255,255,255,0.1)", color: "#fff" }}
        >
          <FontAwesomeIcon icon={s.icon} style={{ width: 15, height: 15 }} />
        </a>
      ))}
    </div>
  );
}
