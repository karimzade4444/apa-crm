export { cn } from "cn";

export const getImageUrl = (path?: string | null): string | undefined => {
  if (!path) return undefined;

  if (path.startsWith("http")) return path;

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_API?.replace(
    /\/api\/?$/,
    "",
  );

  return `${backendUrl}${path.startsWith("/") ? path : `/${path}`}`;
};