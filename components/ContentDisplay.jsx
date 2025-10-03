import { getDocumentContent } from "@/lib/doc"
import Link from "next/link";

export default async function ContentDisplay({id}) {
    const documentContent = await getDocumentContent(id);
    
    
     
  return (
    <>
        <article className="prose dark:prose-invert">
            <h1>{documentContent.title}</h1>
            <div>
              <span>Published on: {documentContent.date}</span>
               {" "} by {" "} <Link href={`/authors/${documentContent.author}`}>{documentContent.author}</Link> Under The <Link href={`/categories/${documentContent.category}`}>{documentContent.category}</Link> category
            </div>
              {documentContent.tags && (
                <div>
                  <span className="text-xl">Tags : </span>
                {documentContent.tags.map(tag =>(
                  <span key={tag} > <Link href={`/tags/${tag}`}>{tag}</Link> </span> 
                ))}
              </div>)}

            <div className="lead" dangerouslySetInnerHTML={{__html:documentContent.contentHtml}}></div>
        </article>
    </>
  )
}
