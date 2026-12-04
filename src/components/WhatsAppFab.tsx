import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

/** Tombol WhatsApp mengambang. Pengganti chatbot prototype. */
export function WhatsAppFab() {
  return (
    <a
      href={waLink(
        "Halo GSA, saya ingin berkonsultasi mengenai rencana proyek saya.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi via WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm font-bold sm:inline">Konsultasi</span>
    </a>
  );
}
