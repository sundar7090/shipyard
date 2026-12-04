"use client";

import { useState } from "react";

type Review = {
  name: string;
  date: string;
  title: string;
  body: string;
};

const reviews: Review[] = [
  {
    name: "Maya R.",
    date: "October 12, 2026",
    title: "Exactly what I hoped for",
    body: "Thoughtful details and lovely quality. It has become part of my everyday routine already.",
  },
  {
    name: "Jordan L.",
    date: "September 28, 2026",
    title: "A small upgrade that feels special",
    body: "The materials feel even better in person, and it arrived carefully packed.",
  },
  {
    name: "Avery T.",
    date: "September 3, 2026",
    title: "Beautiful and useful",
    body: "Simple, well-made, and just as described. I would happily give this as a gift.",
  },
  {
    name: "Sam K.",
    date: "August 19, 2026",
    title: "Already a favorite",
    body: "The design is understated and it fits naturally into my home. Great everyday quality.",
  },
  {
    name: "Riley M.",
    date: "August 2, 2026",
    title: "Worth coming back for",
    body: "A practical object with a little extra care in the finish. Very happy with it.",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="eyebrow">CUSTOMER NOTES</p>
          <h2 id="reviews-title">A few words from home.</h2>
        </div>
        <div className="reviews-rating" aria-label="4.9 out of 5 stars">
          <span className="reviews-stars" aria-hidden="true">★★★★★</span>
          <span>4.9 / 5 · 38 reviews</span>
        </div>
      </div>

      <div className="reviews-content">
        <aside className="reviews-summary" aria-label="Rating breakdown">
          <span className="reviews-average">4.9</span>
          <span className="reviews-stars" aria-hidden="true">★★★★★</span>
          <p>Based on 38 reviews for {productName}</p>
          {[5, 4, 3, 2, 1].map((rating) => (
            <div className="rating-row" key={rating}>
              <span>{rating} stars</span>
              <span className="rating-bar" aria-hidden="true">
                <span style={{ width: `${rating === 5 ? 88 : rating === 4 ? 9 : 1}%` }} />
              </span>
              <span>{rating === 5 ? 33 : rating === 4 ? 4 : 1}</span>
            </div>
          ))}
        </aside>

        <div className="review-list">
          {displayedReviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-card-heading">
                <div>
                  <h3>{review.title}</h3>
                  <span className="reviewer-name">{review.name}</span>
                </div>
                <time>{review.date}</time>
              </div>
              <p>
                <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>{" "}
                {review.body}
              </p>
            </article>
          ))}
          <button
            className="reviews-toggle"
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((expanded) => !expanded)}
          >
            {showAll ? "Show fewer reviews" : `Read all ${reviews.length} reviews`}
          </button>
        </div>
      </div>
    </section>
  );
}
