// Used only as a fallback when the API has no entries yet (e.g. first run
// before MONGODB_URI/Cloudinary are configured), so the board is never empty.

function plate(seed, label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
      <rect width="800" height="600" fill="#20201c"/>
      <rect width="800" height="600" fill="url(#g)"/>
      <defs>
        <pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#33332c" stroke-width="1"/>
        </pattern>
      </defs>
      <circle cx="${60 + (seed * 37) % 680}" cy="${80 + (seed * 53) % 440}" r="3" fill="#b8763c"/>
      <text x="40" y="540" font-family="IBM Plex Mono, monospace" font-size="20" fill="#8a8a7e">${label}</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const placeholderProjects = [];
