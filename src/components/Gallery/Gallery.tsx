import { useState } from 'react';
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

  const filteredGallery =
    activeFilter === 'All'
      ? gallery
      : gallery.filter((item) =>
          item.category.toLowerCase().includes(activeFilter.toLowerCase()),
        );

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
        {filteredGallery.map((item) => (
          <article
            className={`gallery-item gallery-item-${item.size}`}
            key={item.id}
          >
            <div className="gallery-image-wrapper">
              <img src={item.image} alt={item.title} loading="lazy" />

              <span className="gallery-image-number">
                {String(item.id).padStart(2, '0')}
              </span>
            </div>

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
    </section>
  );
}

export default Gallery;
