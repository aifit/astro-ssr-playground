import { client } from "../sdk/client.gen";
import * as sdk from "../sdk";
import type {
  GetPublicArticlesData,
  GetPublicEntitiesData,
  GetPublicCategoriesData,
  GetPublicArticleBySlugData,
  GetPublicEntityBySlugData,
  ResolvePublicPermalinkData,
} from "../sdk/types.gen";

const apiKey = import.meta.env.PUBLIC_MINIMA_API_KEY;
const siteId = import.meta.env.PUBLIC_MINIMA_SITE_ID;

// Configure client once
client.setConfig({
  headers: {
    "X-Api-Key": apiKey,
  },
});

// Export configured SDK methods with siteId pre-filled
export const minima = {
  getPublicSite: () => sdk.getPublicSite({ path: { siteId } }),

  getPublicArticles: (options?: GetPublicArticlesData["query"]) =>
    sdk.getPublicArticles({
      path: { siteId },
      query: {
        limit: 10,
        offset: 0,
        orderBy: "publishedAt",
        order: "desc",
        ...options,
      },
    }),

  getPublicArticleBySlug: (
    slug: string,
    options?: Omit<GetPublicArticleBySlugData["query"], "slug">,
  ) =>
    sdk.getPublicArticleBySlug({
      path: { siteId, slug },
      query: options,
    }),

  getPublicEntities: (options?: GetPublicEntitiesData["query"]) =>
    sdk.getPublicEntities({
      path: { siteId },
      query: {
        limit: 10,
        offset: 0,
        ...options,
      },
    }),

  getPublicEntityBySlug: (
    slug: string,
    options?: Omit<GetPublicEntityBySlugData["query"], "slug">,
  ) =>
    sdk.getPublicEntityBySlug({
      path: { siteId, slug },
      query: options,
    }),

  getPublicCategories: (options?: GetPublicCategoriesData["query"]) =>
    sdk.getPublicCategories({
      path: { siteId },
      query: {
        limit: 10,
        offset: 0,
        ...options,
      },
    }),

  resolvePublicPermalink: (
    path: string,
    options?: Omit<ResolvePublicPermalinkData["query"], "path">,
  ) =>
    sdk.resolvePublicPermalink({
      path: { siteId },
      query: { path, ...options },
    }),
};

export { siteId, apiKey };
