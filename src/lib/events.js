import api from "./api";

// Fetch published promotional banners by category
export const getBanners = async (category = "events") => {
  const response = await api(`/banners?category=${category}`);

  return (response.banners || [])
    .filter((banner) => banner.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
};

// Fetch published events
export const getEvents = async ({
  type,
  page = 1,
  limit = 10,
  search,
} = {}) => {
  const params = new URLSearchParams();

  if (type) params.append("type", type);
  if (page) params.append("page", page);
  if (limit) params.append("limit", limit);
  if (search) params.append("search", search);

  return await api(`/events?${params.toString()}`);
};

// Fetch a single event by slug
export const getEventBySlug = async (slug) => {
  return await api(`/events/${slug}`);
};
