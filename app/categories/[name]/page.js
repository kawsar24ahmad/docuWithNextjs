import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentByCategory } from "@/utils/docs-utils";

export default function CategoriesPage({params:{name}}) {
   const docs = getDocuments();
    
    const content = getDocumentByCategory(docs, name);
    
    return (
      <ContentDisplay id={content[0].id} />
    )
}
