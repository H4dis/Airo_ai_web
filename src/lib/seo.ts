type PageHeadOptions = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
};

export function createPageHead({ title, description, path, noindex = false, type = "website" }: PageHeadOptions) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary" },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
    links: noindex ? [] : [{ rel: "canonical", href: path }],
  };
}
