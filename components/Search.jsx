'use client'

import { useDebounce } from "@/hooks/useDebounce";
import Image from "next/image"
import Link from "next/link";
import { useState } from "react"
import { useRouter } from "next/navigation";


export default function Search({docs}) {
    const router = useRouter();
    const [searchResult, setSearchResult] = useState(null);
    const [term, setTerm] = useState("");
    function handleChange(e){
        const value = e.target.value;
        setTerm(value);
        doSearch(value);
    }
    const doSearch = useDebounce((term) =>{
       const found = docs.filter((doc) => {
        return doc.title.toLowerCase().includes(term.toLowerCase());
       });

       setSearchResult(found);
        
    },5000)


    function closeResults(event) {
        event.preventDefault();
        router.push(event.target.href);
        setTerm("");
        setSearchResult(null);
    }




    return (
        <div className="hidden lg:block py-2 lg:max-w-md lg:flex-auto">
            <button type="button"
                className="focus:[&amp;:not(:focus-visible)]:outline-none hidden h-8 w-full items-center gap-2 rounded-full bg-white pl-2 pr-3 text-sm text-zinc-500 ring-1 ring-zinc-900/10 transition hover:ring-zinc-900/20 dark:bg-white/5 dark:text-zinc-400 dark:ring-inset dark:ring-white/10 dark:hover:ring-white/20 lg:flex">
                <Image alt="search" width={20} height={20} src="/search.svg" className="h-5 w-5" />
                <input
                value={term}
                onChange={handleChange}
                type="text" placeholder="Search..." className="flex-1 focus:border-none focus:outline-none" />
                <kbd className="ml-auto w-auto text-2xs text-zinc-400 dark:text-zinc-500">
                    <kbd className="font-sans">Ctrl </kbd>
                    <kbd className="font-sans">K</kbd></kbd>
            </button>
            {
                searchResult && (
                <div    
                    className="absolute left-0 top-12 z-[999] w-full rounded-md bg-white p-4 shadow"
                >
                    <p className="!text-lg">
                    Showing results for
                    <span className="font-semibold">"{term}":</span>
                    </p>
                    <ul role="list" className="divide-y divide-gray-100 [&>*]:py-2">
                    
                    {
                            searchResult.map(result => (
                                
                                <li key={result.id}><Link className="transition-all hover:text-emerald-600" onClick={closeResults} href={`/docs/${result.id}`}>{result.title}</Link></li>
                            ))
                        }
                    
                    
                    </ul>
                </div>
                )
            }
            
        </div>
            
    )
}
