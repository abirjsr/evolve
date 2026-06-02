import { getTransitionHtml } from "@/lib/legacyHtml";

export function Transition() {
  return <div dangerouslySetInnerHTML={{ __html: getTransitionHtml() }} />;
}
