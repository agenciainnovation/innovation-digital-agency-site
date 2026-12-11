import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/siteData";
import { trackEvent } from "@/lib/tracking";

const FloatingWhatsApp = () => (
  <a
    href={whatsappLink}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackEvent("click_whatsapp", { location: "floating_button" })}
    className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 sm:bottom-8 sm:right-8"
    aria-label="Conversar com a Innovation pelo WhatsApp"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);

export default FloatingWhatsApp;
