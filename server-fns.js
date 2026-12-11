import { createServerFn } from "@tanstack/react-start";

export const getServerInfo = createServerFn({ method: "GET" }).handler(async () => ({
  renderedAt: new Date().toISOString(),
}));

/** Οι φωτογραφίες της γκαλερί, στη σειρά που τις όρισε το μαγαζί. */
export const listGalleryPhotos = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const page = await context
    .getBase44()
    .entities.GalleryPhoto.filter({}, { sort: "sort_order", limit: 200 });
  return page.items;
});

/** Καθαρίζει τη λεζάντα του Instagram από hashtags και πολλές σειρές. */
function cleanCaption(caption) {
  if (!caption) return "";
  const line = caption.split("\n").find((l) => l.trim() && !l.trim().startsWith("#")) || "";
  return line.replace(/#[^\s#]+/g, "").trim().slice(0, 160);
}

/** Οι φωτογραφίες του Instagram λογαριασμού του μαγαζιού, για τη γκαλερί. */
export const listInstagramPhotos = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  try {
    const { accessToken } = await context
      .getBase44()
      .asServiceRole.connectors.getConnection("instagram");

    const meRes = await fetch(
      `https://graph.instagram.com/me?fields=id,username&access_token=${accessToken}`
    );
    const me = await meRes.json();
    if (!me?.id) return [];

    const mediaRes = await fetch(
      `https://graph.instagram.com/${me.id}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=100&access_token=${accessToken}`
    );
    const media = await mediaRes.json();

    return (media.data || [])
      .map((item) => ({
        id: `ig-${item.id}`,
        image: item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url,
        caption: cleanCaption(item.caption),
        permalink: item.permalink,
      }))
      .filter((photo) => photo.image);
  } catch {
    return [];
  }
});