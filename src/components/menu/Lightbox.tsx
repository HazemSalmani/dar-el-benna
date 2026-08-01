import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DishImage } from '../ui/DishImage';

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  src?: string;
  alt: string;
  icon: LucideIcon;
  seed?: string;
}

/** Fullscreen image preview layered above the dish modal. */
export function Lightbox({ open, onClose, src, alt, icon, seed }: LightboxProps) {
  const { t } = useApp();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t('action.close')}
            className="absolute end-4 top-4 grid place-items-center rounded-full bg-white/10 p-2.5 text-white transition-transform hover:scale-105"
          >
            <X size={22} aria-hidden />
          </button>

          <motion.figure
            className="max-h-[86vh] w-full max-w-3xl"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <DishImage
              src={src}
              alt={alt}
              icon={icon}
              seed={seed}
              priority
              className="aspect-[4/3] w-full rounded-2xl"
            />
            <figcaption className="mt-4 text-center font-serif text-lg text-white/90">{alt}</figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
