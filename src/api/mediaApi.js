export function getOpenLibraryCover(isbn, size = "L") {
  if (!isbn) return "";
  return `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg`;
}

export function getYouTubeEmbed(videoId) {
  if (!videoId) return "";
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function getYouTubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export async function findOpenLibraryCover(title) {
  if (!title) return "";
  try {
    const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(title)}&limit=5`);
    if (!response.ok) return "";
    const data = await response.json();
    const match = data.docs?.find((book) => book.cover_i);
    return match?.cover_i ? `https://covers.openlibrary.org/b/id/${match.cover_i}-L.jpg` : "";
  } catch {
    return "";
  }
}

export function getArchiveSearchUrl(title, isbn) {
  const query = title ? `title:"${title}"` : `isbn:${isbn || ""}`;
  return `https://archive.org/search.php?query=${encodeURIComponent(query)}`;
}

export async function findArchivePdfUrl(title, isbn) {
  const fallbackUrl = getArchiveSearchUrl(title, isbn);
  if (!title) return fallbackUrl;

  try {
    const searchUrl = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(`title:"${title}"`)}&fl[]=identifier&fl[]=title&rows=20&page=1&output=json`;
    const response = await fetch(searchUrl);
    if (!response.ok) throw new Error(`Archive search failed (${response.status})`);

    const data = await response.json();
    const candidates = data.response?.docs || [];
    for (const candidate of candidates) {
      if (!candidate.identifier) continue;
      const metadataResponse = await fetch(`https://archive.org/metadata/${encodeURIComponent(candidate.identifier)}`);
      if (!metadataResponse.ok) continue;
      const metadata = await metadataResponse.json();
      const pdf = metadata.files?.find((file) =>
        file.name?.toLowerCase().endsWith(".pdf") &&
        (file.format === "Text PDF" || file.source === "original")
      );
      if (pdf) {
        return `https://archive.org/download/${encodeURIComponent(candidate.identifier)}/${encodeURIComponent(pdf.name)}`;
      }
    }
  } catch {
    return fallbackUrl;
  }

  return fallbackUrl;
}

export function getBookCoverFallback(title, author) {
  const safeTitle = (title || "English Book").replace(/[<>&"]/g, "");
  const safeAuthor = (author || "").replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320">
    <rect width="240" height="320" rx="18" fill="#4f46e5"/>
    <rect x="24" y="24" width="192" height="272" rx="12" fill="#ffffff" opacity=".96"/>
    <path d="M54 70h132" stroke="#6366f1" stroke-width="8" stroke-linecap="round"/>
    <text x="120" y="130" text-anchor="middle" font-family="Arial" font-size="17" font-weight="700" fill="#1e293b">${safeTitle.slice(0, 22)}</text>
    <text x="120" y="250" text-anchor="middle" font-family="Arial" font-size="12" fill="#64748b">${safeAuthor.slice(0, 28)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
