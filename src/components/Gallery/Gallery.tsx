import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type SyntheticEvent,
} from 'react';
import gallery from '../../data/gallery';
import './Gallery.css';

const filters = [
  'All',
  'Nature',
  'Architecture',
  'Street',
  'Travel',
  'Wildlife',
];

const fallbackImage =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect width="800" height="600" fill="%23e9e5dc"/%3E%3Ctext x="400" y="300" text-anchor="middle" dominant-baseline="middle" fill="%2377766f" font-family="Arial,sans-serif" font-size="20"%3EImage unavailable%3C/text%3E%3C/svg%3E';

function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;

  image.onerror = null;
  image.src = fallbackImage;
}

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const dialogTitleId = useId();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const filteredGallery =
    activeFilter === 'All'
      ? gallery
      : gallery.filter((item) =>
          item.category.toLowerCase().includes(activeFilter.toLowerCase()),
        );

  const filteredGalleryLength = filteredGallery.length;

  const selectedPhoto =
    selectedIndex !== null ? filteredGallery[selectedIndex] : null;

  const isLightboxOpen = selectedIndex !== null;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((current) =>
      current === null || filteredGalleryLength === 0
        ? null
        : (current - 1 + filteredGalleryLength) % filteredGalleryLength,
    );
  }, [filteredGalleryLength]);

  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null || filteredGalleryLength === 0
        ? null
        : (current + 1) % filteredGalleryLength,
    );
  }, [filteredGalleryLength]);

  // Manage focus, keyboard navigation, and background scrolling.
  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'button, a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]',
          );

        const visibleFocusableElements = Array.from(
          focusableElements ?? [],
        ).filter(
          (element) =>
            !element.hasAttribute('disabled') &&
            element.tabIndex >= 0 &&
            element.getClientRects().length > 0,
        );

        if (visibleFocusableElements.length === 0) {
          event.preventDefault();
          dialogRef.current?.focus();
          return;
        }

        const firstElement = visibleFocusableElements[0];
        const lastElement =
          visibleFocusableElements[visibleFocusableElements.length - 1];

        const activeElement = document.activeElement;
        const focusIsInside = visibleFocusableElements.includes(
          activeElement as HTMLElement,
        );

        if (!focusIsInside) {
          event.preventDefault();
          (event.shiftKey ? lastElement : firstElement).focus();
        } else if (event.shiftKey && activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      openerRef.current?.focus();
      openerRef.current = null;
    };
  }, [isLightboxOpen, closeLightbox, showNext, showPrevious]);

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-heading">
        <div>
          <p className="section-eyebrow">A COLLECTION OF MOMENTS</p>
          <h2>
            Selected <em>Work.</em>
          </h2>
        </div>

        <p className="gallery-description">
          Places discovered, stories encountered, and little moments worth
          remembering.
        </p>
      </div>

      <div
        className="gallery-filters"
        role="group"
        aria-label="Filter photographs by category"
      >
        {filters.map((filter) => {
          const count =
            filter === 'All'
              ? gallery.length
              : gallery.filter((item) =>
                  item.category.toLowerCase().includes(filter.toLowerCase()),
                ).length;

          return (
            <button
              key={filter}
              type="button"
              className={`gallery-filter ${
                activeFilter === filter ? 'active' : ''
              }`}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              aria-label={`${filter}, ${count} photographs`}
            >
              {filter}
              <span className="gallery-filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="gallery-grid">
        {filteredGallery.map((item, index) => (
          <article
            className={`gallery-item gallery-item-${item.size}`}
            key={item.id}
          >
            <button
              type="button"
              className="gallery-image-button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setSelectedIndex(index);
              }}
              aria-label={`View ${item.title}`}
            >
              <div className="gallery-image-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  onError={handleImageError}
                />

                <span className="gallery-image-number">
                  {String(item.id).padStart(2, '0')}
                </span>

                <span className="gallery-view-label">VIEW PHOTOGRAPH</span>
              </div>
            </button>

            <div className="gallery-item-info">
              <div>
                <h3>{item.title}</h3>
                <p>{item.category}</p>
              </div>

              <span className="gallery-location">{item.location}</span>
            </div>
          </article>
        ))}
      </div>

      {selectedPhoto && selectedIndex !== null && (
        <div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close photograph viewer"
          >
            &times;
          </button>

          <button
            type="button"
            className="lightbox-navigation lightbox-previous"
            onClick={showPrevious}
            aria-label="Previous photograph"
          >
            &#8592;
          </button>

          <div className="lightbox-content">
            <div className="lightbox-visual">
              <div className="lightbox-image-wrapper">
                <img
                  className="lightbox-image"
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  decoding="async"
                  onError={handleImageError}
                />
              </div>

              <div className="lightbox-caption">
                <div>
                  <p>{selectedPhoto.category}</p>
                  <h2 id={dialogTitleId}>{selectedPhoto.title}</h2>
                  <span>{selectedPhoto.location}</span>
                </div>

                <span className="lightbox-counter">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredGalleryLength).padStart(2, '0')}
                </span>
              </div>
            </div>

            {(selectedPhoto.description ||
              selectedPhoto.dateTaken ||
              selectedPhoto.camera ||
              selectedPhoto.lens ||
              selectedPhoto.settings) && (
              <aside
                className="lightbox-details"
                aria-label="Photograph information"
              >
                {selectedPhoto.description && (
                  <div className="lightbox-story">
                    <p className="lightbox-details-label">THE STORY</p>
                    <p className="lightbox-description">
                      {selectedPhoto.description}
                    </p>
                  </div>
                )}

                {(selectedPhoto.dateTaken ||
                  selectedPhoto.camera ||
                  selectedPhoto.lens) && (
                  <div className="lightbox-equipment">
                    <p className="lightbox-details-label">EQUIPMENT</p>

                    <div className="lightbox-equipment-list">
                      {selectedPhoto.dateTaken && (
                        <div className="lightbox-metadata-item">
                          <span>DATE TAKEN</span>
                          <p>{selectedPhoto.dateTaken}</p>
                        </div>
                      )}

                      {selectedPhoto.camera && (
                        <div className="lightbox-metadata-item">
                          <span>CAMERA</span>
                          <p>{selectedPhoto.camera}</p>
                        </div>
                      )}

                      {selectedPhoto.lens && (
                        <div className="lightbox-metadata-item">
                          <span>LENS</span>
                          <p>{selectedPhoto.lens}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {selectedPhoto.settings &&
                  Object.values(selectedPhoto.settings).some(
                    (value) => value !== undefined,
                  ) && (
                    <div className="lightbox-exposure">
                      <p className="lightbox-details-label">
                        EXPOSURE SETTINGS
                      </p>

                      <div className="lightbox-exposure-grid">
                        {selectedPhoto.settings.iso !== undefined && (
                          <div className="lightbox-exposure-item">
                            <span>ISO</span>
                            <p>{selectedPhoto.settings.iso}</p>
                          </div>
                        )}

                        {selectedPhoto.settings.aperture && (
                          <div className="lightbox-exposure-item">
                            <span>APERTURE</span>
                            <p>
                              {selectedPhoto.settings.aperture.startsWith('f/')
                                ? selectedPhoto.settings.aperture
                                : `f/${selectedPhoto.settings.aperture}`}
                            </p>
                          </div>
                        )}

                        {selectedPhoto.settings.shutterSpeed && (
                          <div className="lightbox-exposure-item">
                            <span>SHUTTER SPEED</span>
                            <p>{selectedPhoto.settings.shutterSpeed}</p>
                          </div>
                        )}

                        {selectedPhoto.settings.focalLength && (
                          <div className="lightbox-exposure-item">
                            <span>FOCAL LENGTH</span>
                            <p>
                              {selectedPhoto.settings.focalLength.endsWith('mm')
                                ? selectedPhoto.settings.focalLength
                                : `${selectedPhoto.settings.focalLength}mm`}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
              </aside>
            )}
          </div>

          <button
            type="button"
            className="lightbox-navigation lightbox-next"
            onClick={showNext}
            aria-label="Next photograph"
          >
            &#8594;
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
