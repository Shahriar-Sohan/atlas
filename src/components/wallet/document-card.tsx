import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export type DocumentCardProps = {
  type: string;
  title: string;
  subtitle: string;
  holder: string;
  color: string;
  icon: keyof typeof Feather.glyphMap;
  onPress?: () => void;
}




export default function DocumentCard({title,subtitle,holder,color,icon,onPress}:DocumentCardProps) {
  return (
    <Pressable onPress={onPress} className="h-[166px] rounded-[17px] p-4" style={{backgroundColor: color}}>

      <View className="flex-row items-center justify-between">

        <View>
          <Text className="text-white text-base font-semibold">
            {title}
          </Text>

          <Text className="text-white/70 text-[10px]">
            {subtitle}
          </Text>
        </View>

        <Feather name={icon} size={22} color="white" />

      </View>

    </Pressable>
  );
}