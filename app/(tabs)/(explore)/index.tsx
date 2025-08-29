import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Explore() {
    return <View>
        <Text>Hello</Text>
        <Link href="/(tabs)/(explore)/nested">Nested</Link>
    </View>;
}