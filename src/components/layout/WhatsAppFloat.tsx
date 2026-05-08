import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const consultationMessage = encodeURIComponent(
    `Hello CiT SOLUTIONS,

I would like to request a consultation for CCTV installation and monitoring.

Please contact me with available options and pricing.
Thank you.`,
  );

  return (
    <Link
      href={`https://wa.me/27672751330?text=${consultationMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#5be38f] bg-[radial-gradient(circle_at_30%_30%,#4dff9f,#25D366)] text-white shadow-[0_12px_30px_rgba(37,211,102,0.45)] transition duration-300 hover:scale-110 hover:shadow-[0_18px_34px_rgba(37,211,102,0.55)]"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle strokeWidth={2.3} className="h-7 w-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]" />
    </Link>
  );
}
