import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { whatsappLinkProps } from '@/lib/whatsapp';
import { WHATSAPP_DEFAULT_MESSAGE } from '@/data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Floating WhatsApp action, fixed to the bottom-right of every page.
 *
 * It fades in after a short scroll so it never competes with the hero, keeps a
 * comfortable 56px tap target on mobile, and reveals a label on hover or
 * keyboard focus on larger screens. The link opens wa.me, which resolves to
 * the WhatsApp app on a phone and WhatsApp Web / Desktop on a computer.
 */
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          {...whatsappLinkProps(WHATSAPP_DEFAULT_MESSAGE)}
          aria-label="Chat with Value Greens Impex on WhatsApp"
          initial={{ opacity: 0, scale: 0.72, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 14 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="group fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#1FA855] text-white shadow-[0_8px_28px_-6px_rgb(31_168_85/0.6)] transition-colors duration-300 hover:bg-[#188F47] focus-visible:bg-[#188F47] sm:right-7 sm:bottom-7"
        >
          {/* A soft pulse that runs twice and stops, so it draws the eye once
              without becoming a permanently animating element on the page. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#1FA855] motion-safe:animate-[vg-ping_2.4s_ease-out_2]"
          />
          <WhatsAppIcon size={26} className="relative" />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 rounded-full bg-forest-900 px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-canvas opacity-0 shadow-lift transition-all duration-300 ease-[var(--ease-brand)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
          >
            Message us on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
