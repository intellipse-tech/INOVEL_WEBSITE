import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
      aria-label="Chat with INOVEL on WhatsApp"
    >
      <span
        className={`hidden rounded-full bg-navy px-3 py-1.5 text-xs font-medium text-white shadow-elev transition-all sm:block ${
          hover ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
        }`}
      >
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elev transition-transform hover:scale-105 animate-pulse-ring">
        <MessageCircle className="h-6 w-6" />
      </span>
    </a>
  );
}
