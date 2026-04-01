import { Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFotos } from './_layout';

export default function App() {
    const { fotos } = useFotos();

    const ultimaFoto = fotos[fotos.length - 1];
    return (
        <ScrollView>
            <View style={styles.container}>
                <View style={styles.imageContainer}>
                    <Image style={styles.image} source={{ uri: ultimaFoto }}></Image>
                    <Text>Descrição breve da Foto:</Text>
                    <TextInput style={styles.textInput} />
                </View>
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 300,
        height: 500,
        borderRadius: 30,
    },
    textInput: {
        height: 40,
        width: 300,
        margin: 12,
        borderWidth: 1,
        padding: 10,
    }
});