export function projectListSchema(siteUrl: string, projects: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}projects#webpage`,
    name: "Selected work",
    url: `${siteUrl}projects`,
    hasPart: projects.map((url) => ({
      "@id": url
    })),
  };
}

export interface ProjectDetailData {
    type: string;
    uri:string;
    name: string;
    description: string;
    image: string;
    url: string;
    websiteUrl: string;
    keywords: string;
    datePublished: Date;
    context: string;
    featureList?: string;
}

export function projectDetailSchema(data: ProjectDetailData) {
    const isPersonalProject = data.context === "Personal Project";
    const keywords = data.keywords.includes(",")
    ? data.keywords.split(",").map((tech) => tech.trim())
    : [data.keywords];
    const featureList = data.featureList?.includes(",")
    ? data.featureList.split(",").map((feature) => feature.trim())
    : [data.featureList];

  return {
    
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${data.url}#webpage`,
  "url": data.url,
  "name": data.name,
  ...(isPersonalProject ? { "datePublished": data.datePublished.toISOString() } : {}),
  "author": {
    "@id": "https://wizai.fr/#person"
  },
  "mainEntity": {
    "@type": data.type,
    "@id": `${data.url}${data.uri}`,
    "name": data.name,
    "description": data.description,
    "image": data.image,
    "url": data.websiteUrl,
    ...(isPersonalProject ? { "creator": {"@id": "https://wizai.fr/#person"} } : { "contributor": { "@id": "https://wizai.fr/#person" } }),
    ...(isPersonalProject && { "featureList": featureList }),
    "keywords": keywords,
  }
};
}