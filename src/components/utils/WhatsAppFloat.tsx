import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=917975225390&text&type=phone_number";

export const WhatsAppFloat = () => {
  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 transition hover:scale-105 hover:shadow-green-500/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-300"
    >
      <SiWhatsapp size={26} />
    </Link>
  );
};
