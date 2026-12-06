import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Play, X } from 'lucide-react';
import { MultimediaItem } from '../types/news';
import { MediaImage } from './MediaImage';

interface MultimediaSectionProps {
  items: MultimediaItem[];
  onOpenArticle: (slug: string) => void;
}

export const MultimediaSection: React.FC<MultimediaSectionProps> = ({
  items,
  onOpenArticle,
}) => {
  const [selectedMedia, setSelectedMedia] = useState<MultimediaItem | null>(null);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
      {/* Dark Institutional Multimedia Band (Inspired by Shafaq Multimedia) */}
      <div className="bg-[#1B202B] text-white rounded-sm p-4 sm:p-6 border border-zinc-800">
        <div className="flex items-center justify-between pb-3 mb-5 border-b border-white/10">
          <h2 className="font-headline font-bold text-lg sm:text-xl text-white border-b-2 border-[#C8102E] pb-1 -mb-[13px]">
            الوسائط المرئية (Multimedia)
          </h2>
          <span className="text-xs text-gray-400">تقارير مصورة وإحاطات تقنية</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="group bg-[#12161F] border border-white/10 rounded-sm overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedMedia(item)}
                className="text-right flex-1 flex flex-col"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <MediaImage
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-[#C8102E] group-hover:bg-[#A30D26] text-white flex items-center justify-center shadow transition-colors">
                    <Play className="w-4 h-4 fill-current mr-0.5" />
                  </span>
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/80 text-white text-[11px] font-mono-tabular rounded-sm">
                    {item.duration}
                  </span>
                </div>
                <div className="p-3.5 space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 text-[11px] text-gray-400">
                    <span className="text-[#ff6b81] font-semibold">{item.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.publishedAt}</span>
                  </div>
                  <h3 className="font-headline font-bold text-sm leading-snug text-white group-hover:text-[#ff6b81] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Media Briefing Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-modal-title"
        >
          <div className="bg-[#141923] text-white border border-zinc-700 rounded-md max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="text-xs font-semibold text-[#ff6b81]">{selectedMedia.categoryName}</span>
              <button
                type="button"
                onClick={() => setSelectedMedia(null)}
                className="p-1.5 rounded hover:bg-white/10 text-gray-300"
                aria-label="إغلاق النافذة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black overflow-hidden">
              <MediaImage
                src={selectedMedia.thumbnail}
                alt={selectedMedia.title}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#C8102E] flex items-center justify-center mb-3 shadow-lg">
                  <Play className="w-7 h-7 fill-current text-white" />
                </div>
                <p className="text-xs font-mono-tabular text-gray-200 bg-black/70 px-3 py-1 rounded">
                  إحاطة مرئية مسجلة · المدة {selectedMedia.duration}
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <h3 id="media-modal-title" className="font-headline font-bold text-lg leading-snug">
                {selectedMedia.title}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">{selectedMedia.summary}</p>
              <div className="bg-white/5 border border-white/10 rounded p-3.5 space-y-2">
                <p className="text-xs font-bold text-gray-200">أبرز محاور التقرير المرئي:</p>
                <ul className="space-y-1.5">
                  {selectedMedia.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C8102E] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  className="px-4 py-2 text-xs font-semibold rounded border border-white/20 text-gray-200 hover:bg-white/10"
                >
                  إغلاق
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const slug = selectedMedia.linkedArticleSlug;
                    setSelectedMedia(null);
                    onOpenArticle(slug);
                  }}
                  className="px-4 py-2 text-xs font-bold rounded bg-[#C8102E] hover:bg-[#A30D26] text-white inline-flex items-center gap-1.5"
                >
                  <span>الانتقال إلى المقال الكامل</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
