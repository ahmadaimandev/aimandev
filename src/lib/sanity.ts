import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { getEnv } from "@/lib/env";

let _client: ReturnType<typeof createClient> | null = null;

function getClient() {
  if (!_client) {
    const env = getEnv();
    if (!env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
      throw new Error("Sanity project ID is not configured.");
    }
    _client = createClient({
      projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: "2024-01-01",
      useCdn: false,
    });
  }
  return _client;
}

export const sanityClient = {
  fetch: <T = unknown>(
    query: string,
    params?: Record<string, string>
  ): Promise<T> => getClient().fetch<T>(query, params as never),
};

export function urlFor(source: SanityImageSource) {
  const client = getClient();
  return createImageUrlBuilder(client).image(source);
}
