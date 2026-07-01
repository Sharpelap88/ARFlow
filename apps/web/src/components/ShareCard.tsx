import { useState, useCallback } from "react";
import { Download, Share2, Check, QrCode, Copy } from "lucide-react";
import { useStore } from "../store";

interface ShareCardProps {
  onClose?: () => void;
}

interface VCardData {
  name: string;
  title: string;
  company: string;
  email?: string;
  phone?: string;
  website?: string;
  linkedin?: string;
}

export function ShareCard({ onClose }: ShareCardProps) {
  const { cardData } = useStore();
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const generateVCard = useCallback((data: VCardData): string => {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${data.name}`,
      `TITLE:${data.title}`,
      `ORG:${data.company}`,
    ];

    if (data.email) lines.push(`EMAIL:${data.email}`);
    if (data.phone) lines.push(`TEL:${data.phone}`);
    if (data.website) lines.push(`URL:${data.website}`);
    if (data.linkedin) lines.push(`X-SOCIALPROFILE;type=linkedin:${data.linkedin}`);

    lines.push("END:VCARD");
    return lines.join("\r\n");
  }, []);

  const generateMeCard = useCallback((data: VCardData): string => {
    const params: string[] = [
      `N:${data.name}`,
      `TITLE:${data.title}`,
      `ORG:${data.company}`,
    ];
    if (data.email) params.push(`EMAIL:${data.email}`);
    if (data.phone) params.push(`TEL:${data.phone}`);
    if (data.website) params.push(`URL:${data.website}`);

    return `MECARD:${params.join(";")};;`;
  }, []);

  const downloadVCard = useCallback(() => {
    if (!cardData) return;

    const vcard = generateVCard({
      name: cardData.name,
      title: cardData.title,
      company: cardData.company,
      email: cardData.email,
      phone: cardData.phone,
      website: cardData.website,
      linkedin: cardData.linkedin,
    });

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${cardData.name.replace(/\s+/g, "_")}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  }, [cardData, generateVCard]);

  const copyMeCard = useCallback(() => {
    if (!cardData) return;

    const mecard = generateMeCard({
      name: cardData.name,
      title: cardData.title,
      company: cardData.company,
      email: cardData.email,
      phone: cardData.phone,
      website: cardData.website,
    });

    navigator.clipboard.writeText(mecard).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [cardData, generateMeCard]);

  const shareCardUrl = useCallback(() => {
    if (!cardData) return;
    const url = `${window.location.origin}?card=${cardData.id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [cardData]);

  if (!cardData) {
    return (
      <div className="fixed inset-0 z-[90] bg-black/80 flex items-center justify-center">
        <div className="xaip-glass p-8 rounded-2xl text-center">
          <p className="text-white/70">No card data available</p>
          <button onClick={onClose} className="xaip-btn mt-4">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[90] bg-black/80 flex items-center justify-center p-4">
      <div className="xaip-glass p-6 rounded-2xl max-w-sm w-full relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <span className="text-white/70 text-lg">×</span>
        </button>

        {/* Card preview */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 flex items-center justify-center">
            <span className="text-2xl font-bold text-[#00f0ff]">
              {cardData.name.charAt(0)}
            </span>
          </div>
          <h3 className="text-white font-semibold text-lg">{cardData.name}</h3>
          <p className="text-[#00f0ff]/70 text-sm">{cardData.title}</p>
          <p className="text-white/50 text-xs">{cardData.company}</p>
        </div>

        {/* Contact info */}
        <div className="space-y-2 mb-6">
          {cardData.email && (
            <div className="flex items-center gap-2 text-white/70 text-sm px-3 py-2 bg-white/5 rounded-lg">
              <span className="text-[#00f0ff]/50">Email:</span>
              <span className="truncate">{cardData.email}</span>
            </div>
          )}
          {cardData.phone && (
            <div className="flex items-center gap-2 text-white/70 text-sm px-3 py-2 bg-white/5 rounded-lg">
              <span className="text-[#00f0ff]/50">Phone:</span>
              <span>{cardData.phone}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <button
            onClick={downloadVCard}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff]/20 transition-all"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4" />
                Downloaded!
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download vCard (.vcf)
              </>
            )}
          </button>

          <button
            onClick={copyMeCard}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#7000ff]/10 border border-[#7000ff]/30 text-[#7000ff] hover:bg-[#7000ff]/20 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy MeCard
              </>
            )}
          </button>

          <button
            onClick={shareCardUrl}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#ff00a0]/10 border border-[#ff00a0]/30 text-[#ff00a0] hover:bg-[#ff00a0]/20 transition-all"
          >
            <Share2 className="w-4 h-4" />
            Share Card URL
          </button>

          <button
            onClick={() => {
              const url = `${window.location.origin}?card=${cardData.id}`;
              const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
              window.open(qrUrl, "_blank");
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 transition-all"
          >
            <QrCode className="w-4 h-4" />
            Generate QR Code
          </button>
        </div>
      </div>
    </div>
  );
}
