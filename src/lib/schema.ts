export interface ProjectListData {
  type: string;
  name: string;
  description: string;
  url: string;
  image: string;
}

export function projectListSchema(url: string, projects: ProjectListData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Selected work",
    url,
    description:
      "Selected creative front-end applications, interactive component systems and design-driven interfaces developed by William Nisole.",
    inLanguage: "en",
    hasPart: projects.map((project) => ({
      "@type": project.type,
      name: project.name,
      description: project.description,
      url: project.url,
      image: project.image,
    })),
  };
}

export interface ProjectDetailData {
  seoType: string;
  seoDescription: string;
  name: string;
  description: string;
  image: string;
  url: string;
  websiteUrl: string;
  context: string;
  featureList?: string;
  keywordList: string;
}

export function projectDetailSchema(rootUrl: string, data: ProjectDetailData) {
  const isPersonalProject = data.context === "Personal Project";
  const featureList = data.featureList?.includes(",")
    ? data.featureList.split(",").map((feature) => feature.trim())
    : [data.featureList];
  const keywordList = data.keywordList?.includes(",")
    ? data.keywordList.split(",").map((keyword) => keyword.trim())
    : [data.keywordList];

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: data.url,
    name: data.name,
    description: data.seoDescription,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "William Nisole",
      url: rootUrl,
      sameAs: [
        "https://github.com/wizai",
        "https://www.linkedin.com/in/william-n-01153a116",
      ],
    },
    mainEntity: {
      "@type": data.seoType,
      name: data.name,
      description: data.description,
      image: data.image,
      url: data.websiteUrl,
      keywords: keywordList,
      ...(isPersonalProject
        ? {
            creator: {
              "@type": "Person",
              name: "William Nisole",
              url: rootUrl,
              sameAs: [
                "https://github.com/wizai",
                "https://www.linkedin.com/in/william-n-01153a116",
              ],
            },
            featureList: featureList,
          }
        : {
            contributor: {
              "@type": "Role",
              name: "William Nisole",
              roleName: "Creative Front-End Developer",
              url: rootUrl,
              sameAs: [
                "https://github.com/wizai",
                "https://www.linkedin.com/in/william-n-01153a116",
              ],
            },
          }),
    },
  };
}
