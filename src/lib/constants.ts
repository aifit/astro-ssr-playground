// CDN configuration
export const CDN_BASE_URL = "https://r2.minima.ltd";

// Article-Project Relationship Types
export const RELATIONSHIP_TYPES = ["itemReviewed", "about", "mention"] as const;
export type RelationshipType = typeof RELATIONSHIP_TYPES[number];
