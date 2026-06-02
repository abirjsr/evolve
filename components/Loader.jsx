import { getLoaderHtml } from "@/lib/legacyHtml";

export function Loader() {
  return <div dangerouslySetInnerHTML={{ __html: getLoaderHtml() }} />;
}
