import { useState } from "react";
import {
  Contact,
  Globe,
  Linkedin,
  MessageCircle,
  Mail,
  Calendar,
  Briefcase,
  FolderOpen,
  Layers,
  Play,
  X,
} from "lucide-react";
import { useStore } from "../store";

const buttons = [
  { id: "contact", icon: Contact, label: "Save Contact", color: "#00f0ff" },
  { id: "website", icon: Globe, label: "Website", color: "#00f0ff" },
  { id: "linkedin", icon: Linkedin, label: "LinkedIn", color: "#0077b5" },
  { id: "whatsapp", icon: MessageCircle, label: "WhatsApp", color: "#25d366" },
  { id: "email", icon: Mail, label: "Email", color: "#ea4335" },
  { id: "meeting", icon: Calendar, label: "Book Meeting", color: "#00f0ff" },
  { id: "portfolio", icon: FolderOpen, label: "Portfolio", color: "#7000ff" },
  { id: "cases", icon: Briefcase, label: "Case Studies", color: "#7000ff" },
  { id: "services", icon: Layers, label: "Services", color: "#ff00a0" },
  { id: "demo", icon: Play, label: "Product Demo", color: "#ff00a0" },
];

export function FloatingUI() {
  const [expanded, setExpanded] = useState(false);
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const { cardData, setActiveMode } = useStore();

  const handleButtonClick = (id: string) => {
    setActiveButton(id);
    setActiveMode(id);

    // Execute action based on button type
    switch (id) {
      case "contact":
        if (cardData?.email) {
          window.location.href = `mailto:${cardData.email}`;
        }
        break;
      case "email":
        if (cardData?.email) {
          window.location.href = `mailto:${cardData.email}`;
        }
        break;
      case "website":
        if (cardData?.website) {
          window.open(cardData.website, "_blank");
        }
        break;
      case "linkedin":
        if (cardData?.linkedin) {
          window.open(cardData.linkedin, "_blank");
        }
        break;
      case "whatsapp":
        if (cardData?.whatsapp) {
          window.open(`https://wa.me/${cardData.whatsapp.replace(/\D/g, "")}`, "_blank");
        }
        break;
      default:
        break;
    }

    // Track analytics
    fetch(`${import.meta.env.VITE_API_URL}/api/analytics/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_type: "button_click",
        button_id: id,
        card_id: cardData?.id,
      }),
    }).catch(() => {});
  };

  return (
    <>
      {/* Main menu toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-black/80 border border-[#00f0ff]/30 flex items-center justify-center xaip-glow transition-all duration-300 hover:scale-110"
      >
        {expanded ? (
          <X className="w-6 h-6 text-[#00f0ff]" />
        ) : (
          <div className="w-6 h-6 relative">
            <div className="absolute inset-0 border-2 border-[#00f0ff] rounded-full animate-ping opacity-30" />
            <div className="absolute inset-0 border border-[#00f0ff] rounded-full" />
          </div>
        )}
      </button>

      {/* Expanded menu */}
      {expanded && (
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-2 items-end">
          {buttons.map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.id}
                onClick={() => handleButtonClick(btn.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                  activeButton === btn.id
                    ? "bg-[#00f0ff]/20 border-[#00f0ff]"
                    : "bg-black/80 border-white/10"
                } border backdrop-blur-sm`}
                style={{
                  animationDelay: `${buttons.indexOf(btn) * 50}ms`,
                }}
              >
                <span className="text-white text-sm font-medium">{btn.label}</span>
                <Icon className="w-4 h-4" style={{ color: btn.color }} />
              </button>
            );
          })}
        </div>
      )}

      {/* Top info bar */}
      {cardData && (
        <div className="fixed top-6 left-6 right-6 z-40 xaip-glass p-4 flex items-center justify-between">
          <div>
            <h2 className="text-white font-semibold text-sm">{cardData.name}</h2>
            <p className="text-[#00f0ff]/70 text-xs">
              {cardData.title} {cardData.company && `| ${cardData.company}`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-white/50 text-xs">AR Active</p>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#00f0ff] rounded-full animate-pulse" />
              <span className="text-[#00f0ff] text-xs">Live</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
