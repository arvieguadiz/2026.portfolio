import { useEffect, useState } from 'react';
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

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredGallery =
    activeFilter === 'All'
      ? gallery
      : gallery.filter((item) =>
          item.category.toLowerCase().includes(activeFilter.toLowerCase()),
        );

  const selectedPhoto =
    selectedIndex !== null ? filteredGallery[selectedIndex] : null;

  const closeLightbox = () => setSelectedIndex(null);

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + filteredGallery.length) % filteredGallery.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % filteredGallery.length,
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      }

      if (event.key === 'ArrowLeft') {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + filteredGallery.length) % filteredGallery.length,
        );
      }

      if (event.key === 'ArrowRight') {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % filteredGallery.length,
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, filteredGallery.length]);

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

      <div className="gallery-filters" aria-label="Filter photographs">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`gallery-filter ${
              activeFilter === filter ? 'active' : ''
            }`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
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
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${item.title}`}
            >
              <div className="gallery-image-wrapper">
                <img src={item.image} alt={item.title} loading="lazy" />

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
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <button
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
            <img
              className="lightbox-image"
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
            />

            <div className="lightbox-caption">
              <div>
                <p>{selectedPhoto.category}</p>
                <h2>{selectedPhoto.title}</h2>
                <span>{selectedPhoto.location}</span>
              </div>

              <span className="lightbox-counter">
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredGallery.length).padStart(2, '0')}
              </span>
            </div>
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
