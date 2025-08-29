import { Text, TextInput, View } from "react-native";

export default function Nested() {
    return <View>
        <Text>Hello World</Text>
        <TextInput style={{ borderWidth: 1, borderColor: 'black', padding: 10, borderRadius: 10 }} />
    </View>;
}