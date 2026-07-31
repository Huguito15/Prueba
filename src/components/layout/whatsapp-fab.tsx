"use client";

import { motion } from "framer-motion";
import { business } from "@/lib/business";
import { trackEvent } from "@/modules/analytics/client";

export function WhatsAppFab() {
  return (
    <motion.a
      href={business.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
      aria-label={`Escríbenos por WhatsApp al ${business.whatsapp}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-deep"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M12.001 2.001c-5.514 0-9.983 4.469-9.983 9.983 0 1.762.462 3.484 1.34 5.005L2 22l5.164-1.354a9.94 9.94 0 0 0 4.837 1.234h.005c5.514 0 9.983-4.469 9.983-9.983 0-2.667-1.038-5.174-2.924-7.061a9.925 9.925 0 0 0-7.064-2.935zm0 18.147h-.004a8.14 8.14 0 0 1-4.15-1.136l-.297-.176-3.065.804.819-2.99-.194-.307a8.12 8.12 0 0 1-1.246-4.339c0-4.487 3.652-8.139 8.14-8.139 2.174 0 4.217.848 5.755 2.387a8.09 8.09 0 0 1 2.384 5.757c-.001 4.488-3.653 8.139-8.142 8.139z" />
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.148.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      </svg>
      <span className="sr-only">Escríbenos por WhatsApp</span>
    </motion.a>
  );
}
