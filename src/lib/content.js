export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
export const wrap = (x, n) => ((x % n) + n) % n;
export function readLocal(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
export async function loadContent() {
  const responses = await Promise.all([
    fetch(asset("content/projects.json")),
    fetch(asset("content/site.json")),
  ]);
  if (responses.some((res) => !res.ok))
    throw new Error("项目资料暂时无法载入");
  const [items, site] = await Promise.all(responses.map((res) => res.json()));
  const strings = [
    "slug",
    "title",
    "subtitle",
    "englishTitle",
    "summary",
    "category",
    "status",
    "cover",
    "scope",
    "background",
    "period",
    "role",
    "achievement",
  ];
  const arrays = ["stack", "tags", "features", "highlights", "media", "contributions", "results"];
  if (
    !Array.isArray(items) ||
    !items.length ||
    items.some(
      (p) =>
        !p ||
        strings.some((k) => typeof p[k] !== "string" || !p[k].trim()) ||
        arrays.some((k) => !Array.isArray(p[k])) ||
        !p.media.length ||
        !p.contributions.length ||
        !p.results.length ||
        p.contributions.some((entry) => !entry?.title || !entry?.text) ||
        p.results.some((result) => typeof result !== "string" || !result.trim()) ||
        p.media.some(
          (m) =>
            !m ||
            !["image", "video"].includes(m.type) ||
            !m.id ||
            !m.src ||
            !m.title ||
            (m.type === "video" && !m.poster),
        ) ||
        p.features.some((f) => !f?.title || !f?.text),
    )
  )
    throw new Error("项目数据不完整，请检查项目配置后重试");
  if (
    !site ||
    ["name", "owner", "intro", "about", "education", "focus"].some(
      (key) => typeof site[key] !== "string" || !site[key].trim(),
    ) ||
    !Array.isArray(site.capabilities) ||
    !site.capabilities.length ||
    site.capabilities.some((entry) => !entry?.title || !entry?.text)
  )
    throw new Error("个人介绍暂时无法载入，请检查网站配置后重试");
  return { projects: items, site };
}
export function imageProps(media, size = "(max-width: 700px) 94vw, 50vw") {
  return {
    src: asset(media.src),
    srcSet: media.variants
      ?.map((v) => `${asset(v.src)} ${v.width}w`)
      .join(", "),
    sizes: size,
  };
}
