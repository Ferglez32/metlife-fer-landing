import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const FloatingWhatsApp = () => {
  const link = buildWhatsAppLink("Hola, me interesa información sobre los planes de MetLife México.");
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-elegant transition-transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40" />
      <MessageCircle className="relative h-7 w-7" />
    </motion.a>
  );
};
