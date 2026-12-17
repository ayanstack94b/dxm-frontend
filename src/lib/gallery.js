import api from "./api";

function normalizeGalleryPhoto(photo) {
  const event = photo.eventSnapshot || {};

  const eventId =
    typeof photo.event === "string" ? photo.event : photo.event?._id || "";

  const bands = Array.isArray(photo.bands)
    ? photo.bands
    : Array.isArray(event.bands)
      ? event.bands
      : [];

  return {
    id: photo._id,
    url: photo.image?.url || "",
    publicId: photo.image?.publicId || "",
    alt: photo.caption || event.title || "DXM India event photograph",
    caption: photo.caption || "",
    description: photo.description || "",
    eventId,
    eventName: event.title || "",
    eventSlug: event.slug || "",
    eventType: event.type || "",
    eventDate: event.date || photo.photoDate || "",
    venue: event.venueName || "",
    city: event.city || "",
    bands,
    isFeatured: Boolean(photo.isFeatured),
    displayOrder: photo.displayOrder ?? 0,
  };
}

export const getGalleryImages = async ({
  page = 1,
  limit = 20,
  sort = "latest",
} = {}) => {
  const params = new URLSearchParams();

  params.append("page", String(page));
  params.append("limit", String(limit));
  params.append("sort", sort);

  const response = await api(`/gallery?${params.toString()}`);

  return {
    images: (response.photos || [])
      .map(normalizeGalleryPhoto)
      .filter((photo) => photo.url),

    pagination: {
      total: response.pagination?.total ?? 0,
      page: response.pagination?.page ?? page,
      limit: response.pagination?.limit ?? limit,
      totalPages: response.pagination?.totalPages ?? 0,
    },
  };
};
