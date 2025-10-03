import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentByTag } from "@/utils/docs-utils";

export default function TagsPage({params:{name}}) {
   const docs = getDocuments();
    
    const content = getDocumentByTag(docs, name);
    
    return (
      <ContentDisplay id={content[0].id} />
    )
}
