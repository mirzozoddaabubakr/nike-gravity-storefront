export const GITHUB_REPO_BASE_PATH = "/nike-gravity-storefront";

export const PRODUCT_IDS = [
  "prod_x1",
  "prod_l1",
  "prod_c1",
  "prod_c2",
  "prod_a1",
  "prod_x2",
] as const;

export function withBasePath(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
