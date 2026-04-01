import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { navigate } from 'expo-router/build/global-state/routing';
import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useFotos } from './_layout';


export default function App() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();
    const [imageURI, setImageURI] = useState("");
    const cameraRef = useRef<CameraView>(null);
    const context = useFotos();
    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }

    async function takePicture() {
        
        if (cameraRef.current) {
            const foto = await cameraRef.current.takePictureAsync();
            context.adicionarFoto(foto.uri);
            setImageURI(foto.uri);
            navigate('/previewPhoto');
        }
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="grant permission" />
            </View>
        );
    }


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Button title="Voltar" onPress={() => router.navigate("..")} />
            </View>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
            <View style={styles.buttonContainer}>
                <Button title="Tire uma foto" onPress={() => takePicture()} />
            </View>
        </View>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        width: 300,
        height: 500,
        borderRadius: 30,
        top: -100
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 100,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        justifyContent: 'center'
    },
    button: {
        flex: 1,
        alignItems: 'center',
    },
    header: {
        position: 'absolute',
        bottom: 820,
        right: 150,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        justifyContent: 'center'
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
});