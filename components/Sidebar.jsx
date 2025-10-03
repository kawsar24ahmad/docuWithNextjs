'use client'

import Link from "next/link"
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getDocumentByAuthor, getDocumentByCategory, getDocumentByTag } from "@/utils/docs-utils";

export default function Sidebar({ docs }) {
  const pathName = usePathname();

  const [rootNodes, setRootNodes] = useState([]);
  const [notRootNodes, setNotRootNodes] = useState({});

  

  useEffect(()=>{
    let matchedDocs = docs;
    if (pathName.includes('/authors')) {
      const author = pathName.split("/")[2];
      matchedDocs = getDocumentByAuthor(docs, author);
      
    }
    else if (pathName.includes('/tags')) {
      const tag = pathName.split("/")[2];
      matchedDocs = getDocumentByTag(docs, tag);

    }
    else if (pathName.includes('/categories')) {
      const category = pathName.split("/")[2];
       matchedDocs = getDocumentByCategory(docs, category);

    }

    const roots = matchedDocs.filter(doc => !doc.parent);
    const notRoots = Object.groupBy(matchedDocs.filter(doc => doc.parent), (({ parent }) => parent));


    const notRootsKeys = Reflect.ownKeys(notRootNodes);

    notRootsKeys.forEach(key => {
      const foundInRoots = roots.find(root => root.id == key);
      if (!foundInRoots) {
        const foundInDocs = docs.find(doc => doc.id == key);
        roots.push(foundInDocs);
      }
    })


     roots.sort((a, b) => {
        if (a.order < b.order) {
            return -1;
        }
        if (a.order > b.order) {
            return 1;
        }
        return 0;
    });
    


    setRootNodes([...roots]);
    setNotRootNodes({...notRoots});


  },[pathName]);

  

  return (
    <nav className="hidden lg:mt-10 lg:block">
      <ul role="list" className="border-l border-transparent">

        {
          rootNodes.map(rootNode => (
            <li key={rootNode.id} className="relative">
              <Link
                className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
                href={`/docs/${rootNode.id}`}
              ><span className="truncate">{rootNode.title}</span></Link
              >
              {
notRootNodes[rootNode.id] && (
<ul role="list" style={{ opacity: 1 }}>
                {
                  notRootNodes[rootNode.id].map(subNode => (
                    <li key={subNode.id}>
                      <Link
                        className="flex justify-between gap-2 py-1 pl-7 pr-3 text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                        href={`/docs/${rootNode.id}/${subNode.id}`}
                      ><span className="truncate">{subNode.title}</span></Link
                      >
                    </li>
                  ))
                }



              </ul>
)
              }
              
            </li>
          ))
        }


      </ul>
    </nav >
  )
}
