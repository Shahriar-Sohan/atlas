import useWallet from "@/hooks/useWallet";
import { View } from "react-native";
import DocumentCard from "./document-card";

export default function CardStack(){

    const [sortedDocument, handleSelect, selectedId] = useWallet();

    return (
        <View>
            {sortedDocument.map((document,index)=> 
            <View style={{marginTop: index === 0 ? 0:-107}}
             key={document.id}
             
             >
                <DocumentCard onPress={()=>handleSelect(document.id)}
                {...document}  />
            </View>
            
        )}
        </View>
    )
}