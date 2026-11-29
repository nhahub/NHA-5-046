import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import ProductImage from '../ui/ProductImage';

/** Main photo with thumbnails. Without photos it shows the laptop drawing. */
function ProductGallery({ images = [], name = '' }) {
  const { t } = useTranslation('catalog');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const safeIndex = selectedIndex < images.length ? selectedIndex : 0;
  const activeSrc = images[safeIndex];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-line bg-surface-media p-6">
        <ProductImage src={activeSrc} alt={name} className="size-full object-contain" />
      </div>

      {images.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3"
          role="group"
          aria-label={t('productDetails.galleryLabel')}
        >
          {images.map((src, index) => {
            const active = index === safeIndex;
            return (
              <button
                key={`${src}-${index}`}
                type="button"
                className={`flex aspect-[4/3] cursor-pointer items-center justify-center rounded-md border bg-surface p-2 ${active ? 'border-ink shadow-selected' : 'border-line hover:border-line-strong'}`}
                aria-label={t('productDetails.thumbnailAlt', { name, index: index + 1 })}
                aria-pressed={active}
                onClick={() => setSelectedIndex(index)}
              >
                <ProductImage src={src} alt="" className="size-full object-contain" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
