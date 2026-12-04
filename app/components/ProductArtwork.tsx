import type { Product } from "../data/products";

type ProductArtworkProps = {
  product: Product;
};

export default function ProductArtwork({ product }: ProductArtworkProps) {
  const accent = product.artAccent;

  return (
    <div
      className={`product-art product-art--${product.artwork}`}
      style={{ backgroundColor: product.artBackground }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 200" role="presentation">
        {product.artwork === "mug" && (
          <>
            <ellipse cx="112" cy="146" rx="60" ry="12" fill="#55483d" opacity=".12" />
            <path d="M151 79h18c24 0 23 43-2 43h-16" fill="none" stroke={product.artColor} strokeWidth="12" />
            <path d="M63 63h91l-7 76c-1 12-10 20-23 20H94c-13 0-22-8-23-20z" fill={product.artColor} />
            <ellipse cx="108.5" cy="64" rx="45.5" ry="10" fill={accent} />
            <ellipse cx="108.5" cy="66" rx="34" ry="5" fill="#73503e" opacity=".62" />
            <path d="M79 91c11 7 11 22 0 29" fill="none" stroke="#fff" strokeWidth="4" opacity=".3" />
          </>
        )}
        {product.artwork === "pour-over" && (
          <>
            <ellipse cx="119" cy="160" rx="68" ry="11" fill="#55483d" opacity=".12" />
            <path d="M66 70h106l-20 47H86z" fill={product.artColor} />
            <path d="M85 117h68l-7 12H92z" fill={accent} />
            <path d="M94 132h51v24c0 11-8 18-19 18h-14c-11 0-18-7-18-18z" fill="#f3f1e9" fillOpacity=".76" stroke={product.artColor} strokeWidth="4" />
            <path d="M97 146h45v10c0 8-7 13-16 13h-13c-9 0-16-5-16-13z" fill={product.artColor} fillOpacity=".72" />
            <path d="M82 70l12 29m7-29 7 33m9-33v35m10-35-5 35m17-35-10 34m25-34-15 30" stroke={accent} strokeWidth="3" opacity=".8" />
          </>
        )}
        {product.artwork === "tote" && (
          <>
            <ellipse cx="120" cy="160" rx="66" ry="10" fill="#55483d" opacity=".12" />
            <path d="M76 79h88l-8 79H84z" fill={product.artColor} />
            <path d="M94 82V68c0-32 52-32 52 0v14" fill="none" stroke={product.artColor} strokeWidth="10" />
            <path d="M91 99h58v3H91z" fill={accent} opacity=".9" />
            <path d="M106 119h27v19h-27z" fill={accent} opacity=".8" />
            <path d="M92 88v61m58-61v61" stroke="#fff" strokeWidth="2" opacity=".18" />
          </>
        )}
        {product.artwork === "lamp" && (
          <>
            <ellipse cx="120" cy="165" rx="58" ry="10" fill="#55483d" opacity=".12" />
            <path d="M84 67h72l17 48H67z" fill={product.artColor} />
            <path d="M119 115v39" stroke={product.artColor} strokeWidth="9" />
            <path d="M91 155h58c12 0 18 5 18 10H73c0-5 6-10 18-10z" fill={product.artColor} />
            <path d="M91 120l7 25m13-27 3 28m13-28-3 28m16-28-8 27" stroke={accent} strokeWidth="3" opacity=".75" />
            <path d="M91 72h58" stroke={accent} strokeWidth="4" opacity=".8" />
          </>
        )}
        {product.artwork === "notebook" && (
          <>
            <ellipse cx="120" cy="158" rx="68" ry="12" fill="#55483d" opacity=".12" />
            <path d="M69 56h91c9 0 16 7 16 16v79H84c-9 0-15-7-15-16z" fill={product.artColor} />
            <path d="M84 56v95c0-9-6-16-15-16V72c0-9 6-16 15-16z" fill={accent} />
            <path d="M102 83h47m-47 13h47m-47 13h34" stroke="#fff" strokeWidth="3" opacity=".56" />
            <path d="M84 56v95" stroke="#fff" strokeWidth="2" opacity=".4" />
          </>
        )}
        {product.artwork === "bottle" && (
          <>
            <ellipse cx="120" cy="164" rx="43" ry="10" fill="#55483d" opacity=".12" />
            <path d="M103 49h34v20l12 15v66c0 10-7 17-17 17h-24c-10 0-17-7-17-17V84l12-15z" fill={product.artColor} />
            <path d="M105 48h30v17h-30z" fill={accent} />
            <path d="M104 101v44c0 8 4 12 11 12" fill="none" stroke="#fff" strokeWidth="5" opacity=".3" />
            <path d="M93 89h54" stroke={accent} strokeWidth="3" opacity=".7" />
          </>
        )}
        {product.artwork === "planter" && (
          <>
            <ellipse cx="120" cy="161" rx="59" ry="11" fill="#55483d" opacity=".12" />
            <path d="M80 106h80l-9 48c-2 10-9 15-20 15h-22c-11 0-18-5-20-15z" fill={product.artColor} />
            <path d="M74 98h92v15H74z" fill={accent} />
            <path d="M120 97V47m0 31C89 76 88 57 92 44c19 2 28 14 28 34zm0-13c5-25 23-32 38-28-1 21-14 32-37 33z" fill={product.artAccent} />
            <path d="M91 124h58" stroke="#fff" strokeWidth="3" opacity=".24" />
          </>
        )}
        {product.artwork === "throw" && (
          <>
            <ellipse cx="120" cy="158" rx="73" ry="10" fill="#55483d" opacity=".12" />
            <path d="M62 80c18-12 34 8 53-2 21-12 36 7 63 0v66c-20 9-35-8-55 2-23 11-39-5-61 3z" fill={product.artColor} />
            <path d="M67 93c17-10 33 8 51-2 21-11 37 8 55 1m-106 15c18-10 33 8 52-2 21-11 37 8 55 1m-107 15c18-10 33 8 52-2 20-11 36 8 54 1" fill="none" stroke={accent} strokeWidth="4" opacity=".8" />
            <path d="M70 151l-3 9m15-11-3 9m15-10-3 9m15-9-3 9m15-8-3 8m15-9-3 9m15-11-3 9m15-11-3 9m15-11-3 9" stroke={product.artColor} strokeWidth="3" />
          </>
        )}
      </svg>
    </div>
  );
}
