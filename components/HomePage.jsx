import { getHomePageHtml } from "@/lib/legacyHtml";

export function HomePage() {
  return <div dangerouslySetInnerHTML={{ __html: getHomePageHtml() }} />;
}
