import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/data/siteData";

type PageMetaProps = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedAt?: string;
};

const PageMeta = ({
  title,
  description,
  path,
  noindex = false,
  type = "website",
  publishedAt,
}: PageMetaProps) => {
  const canonical = `${siteConfig.url}${path}`;
  const fullTitle = path === "/" ? title : `${title} | Agência Innovation`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      {publishedAt && <meta property="article:published_time" content={publishedAt} />}
    </Helmet>
  );
};

export default PageMeta;
