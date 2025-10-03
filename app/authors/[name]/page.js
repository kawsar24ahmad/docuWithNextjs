import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentByAuthor } from "@/utils/docs-utils";

export default function AuthorPage({params:{name}}) {
  const docs = getDocuments();
  
  const content = getDocumentByAuthor(docs, name);
  
  return (
    <ContentDisplay id={content[0].id} />
  )
}
