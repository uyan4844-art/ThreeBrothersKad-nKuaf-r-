/**
 * Image System Utilities for ThreeBrothers Bayan Kuaförü
 * 
 * Strict Rule:
 * We do not use fake stock photography to impersonate real salon work.
 * This utility provides aspect ratios and graceful placeholder generation
 * so real salon photography can be slotted in seamlessly without restructuring.
 */

export const IMAGE_RATIOS = {
  SQUARE: '1 / 1',
  PORTRAIT: '4 / 5',
  EDITORIAL: '16 / 9',
  HERO: '4 / 5',
  WIDE: '16 / 10'
};

/**
 * Generates an honest, refined neutral SVG data URL placeholder for salon photography slots
 * @param {string} label - Category or description of the image slot
 * @param {number} width - Base width
 * @param {number} height - Base height
 * @returns {string} SVG Data URL
 */
export function getPlaceholderImageUrl(label = "Salon Fotoğraf Alanı", width = 800, height = 1000) {
  const cleanLabel = label.replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#22201F"/>
        <stop offset="50%" stop-color="#191817"/>
        <stop offset="100%" stop-color="#141312"/>
      </linearGradient>
      <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#DFC49E"/>
        <stop offset="100%" stop-color="#C8A97E"/>
      </linearGradient>
    </defs>

    <!-- Background Surface -->
    <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>

    <!-- Subtle Hairline Inner Border -->
    <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="#C8A97E" stroke-width="1" stroke-opacity="0.25"/>

    <!-- Neutral Camera / Frame Silhouette Icon -->
    <circle cx="${width / 2}" cy="${height / 2 - 45}" r="36" fill="#181716" stroke="url(#brassGrad)" stroke-width="1.5" stroke-opacity="0.8"/>
    <path d="M${width / 2 - 14} ${height / 2 - 45} L${width / 2 + 14} ${height / 2 - 45} M${width / 2} ${height / 2 - 59} L${width / 2} ${height / 2 - 31}" stroke="#C8A97E" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.8"/>

    <!-- Brand Name -->
    <text x="50%" y="${height / 2 + 25}" text-anchor="middle" fill="url(#brassGrad)" font-family="'Cormorant Garamond', Georgia, serif" font-size="20" font-weight="600" letter-spacing="2">THREEBROTHERS</text>
    
    <!-- Dynamic Category / Slot Label -->
    <text x="50%" y="${height / 2 + 52}" text-anchor="middle" fill="#E8E4DF" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="600" letter-spacing="3">${cleanLabel.toUpperCase()}</text>
    
    <!-- Honest Placeholder Notice -->
    <text x="50%" y="${height / 2 + 78}" text-anchor="middle" fill="#9E9A93" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" letter-spacing="1">Manavgat · Fotoğraf Alanı</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
