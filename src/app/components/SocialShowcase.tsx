import { useState, useRef, useEffect } from 'react';
import type { ReactElement } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ExternalLink } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import type { SocialPost } from '../context/ContentContext';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M16.5 3c.4 2.2 1.9 3.7 4.2 3.9v3c-1.5.1-2.9-.4-4.2-1.3v6.6c0 3.3-2.7 5.8-5.9 5.6-3-.2-5.3-2.7-5.3-5.7 0-3.1 2.5-5.7 5.7-5.7.4 0 .7 0 1.1.1v3.1a2.7 2.7 0 0 0-1.1-.2 2.7 2.7 0 1 0 2.7 2.7V3h2.8Z"
        stroke="currentColor"
        strokeWidth="0.4"
        fill="currentColor"
      />
    </svg>
  );
}

type PlatformKey = 'instagram' | 'tiktok';

interface AccountMeta {
  key: PlatformKey;
  label: string;
  icon: (props: { className?: string }) => ReactElement;
  gradient: string;
  ctaLabel: string;
}

const ACCOUNTS: AccountMeta[] = [
  {
    key: 'instagram',
    label: 'Instagram',
    icon: InstagramIcon,
    gradient: 'from-[#f58529] via-[#dd2a7b] to-[#8134af]',
    ctaLabel: 'Síguenos en Instagram'
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    icon: TikTokIcon,
    gradient: 'from-[#25F4EE] to-[#000000]',
    ctaLabel: 'Síguenos en TikTok'
  }
];

function PostThumb({ post }: { post: SocialPost }) {
  const hasImage = Boolean(post.image);
  return (
    <div className="relative flex-1 min-w-0 aspect-[9/16] rounded-xl overflow-hidden bg-gray-100 group/post">
      {hasImage ? (
        <img
          src={post.image}
          alt={post.caption || 'Publicación'}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover/post:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 text-center px-2">
          Sin publicación
        </div>
      )}
      {post.isVideo && hasImage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-black/40 backdrop-blur-sm rounded-full p-2.5">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
        </div>
      )}
      {post.caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 pt-6 pb-2">
          <p className="text-white text-[10px] leading-tight line-clamp-2">{post.caption}</p>
        </div>
      )}
    </div>
  );
}

function PreviewPanel({ account, meta }: { account: ReturnType<typeof useContent>['content']['social']['instagram']; meta: AccountMeta }) {
  const Icon = meta.icon;
  const posts = (account.posts || []).slice(0, 3);
  const hasAnyPost = posts.some(p => p.image);

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-4 md:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-white flex-shrink-0`}>
            <Icon className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div className="min-w-0 text-left">
            <p className="text-sm md:text-base font-semibold text-gray-900 truncate">{account.handle}</p>
            {account.followersLabel && (
              <p className="text-xs text-gray-500 truncate">{account.followersLabel}</p>
            )}
          </div>
        </div>

        <a
          href={account.profileUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 md:px-4 py-2 rounded-full bg-gradient-to-r ${meta.gradient} text-white text-xs md:text-sm font-medium hover:shadow-md transition-shadow whitespace-nowrap`}
        >
          <span className="hidden sm:inline">{meta.ctaLabel}</span>
          <span className="sm:hidden">Seguir</span>
          <ExternalLink className="w-3 h-3 md:w-3.5 md:h-3.5" />
        </a>
      </div>

      {hasAnyPost ? (
        <div className="flex gap-2 md:gap-3">
          {posts.map(post => (
            <PostThumb key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="py-10 text-center text-sm text-gray-400 bg-gray-50 rounded-xl">
          Pronto nuevas publicaciones
        </div>
      )}
    </div>
  );
}

export function SocialShowcase() {
  const { content } = useContent();
  const [active, setActive] = useState<PlatformKey | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActive(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeMeta = ACCOUNTS.find(a => a.key === active) || null;

  return (
    <section id="redes" className="py-14 md:py-20 bg-white" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Este bloque se reemplaza por el panel de previsualización, en vez de agregarse debajo */}
        <div className="mb-8 md:mb-10 min-h-[92px] md:min-h-[104px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {activeMeta ? (
              <motion.div
                key={activeMeta.key}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <PreviewPanel account={content.social[activeMeta.key]} meta={activeMeta} />
              </motion.div>
            ) : (
              <motion.div
                key="title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-center"
              >
                <h2 className="text-4xl md:text-5xl mb-4">
                  <span className="bg-gradient-to-r from-[#c026d3] to-[#a855f7] bg-clip-text text-transparent">
                    Síguenos en Redes
                  </span>
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Toca un ícono para ver nuestras últimas publicaciones
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 md:gap-8">
          {ACCOUNTS.map(account => {
            const Icon = account.icon;
            const isActive = active === account.key;
            return (
              <button
                key={account.key}
                onClick={() => setActive(prev => (prev === account.key ? null : account.key))}
                aria-expanded={isActive}
                aria-label={`Ver publicaciones de ${account.label}`}
                className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${account.gradient} flex items-center justify-center text-white shadow-lg transition-all hover:scale-105 active:scale-95 ${
                  isActive ? 'ring-4 ring-offset-2 ring-[#a855f7]/40' : ''
                }`}
              >
                <Icon className="w-7 h-7 md:w-9 md:h-9" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}