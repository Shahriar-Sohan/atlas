import { documents, type WalletDocument } from "@/constants/documents";
import { useState } from "react";






export default function useWallet(){
    
    const [selectedId, setSelectedId] = useState< string | null>( null );
    const [sortedDocuments, setSortedDocuments] = useState<WalletDocument[]>(documents);

    function handleSelect(id:string){
        if(selectedId === id ){
            setSelectedId(null)
            setSortedDocuments(documents)
        }else{
            for (let n = 0;n<documents.length;n++){
                if(documents[n].id === id){
                    setSelectedId(id)
                    let newArray=[...documents]
                    newArray.splice(n,1)
                    newArray.unshift(documents[n])
                    setSortedDocuments(newArray)
                    break
                }
            }

        }
    }

    
return [sortedDocuments, handleSelect, selectedId] as const;
    
    

}