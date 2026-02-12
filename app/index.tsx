import { useRouter } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity, Image  } from "react-native";

export default function Home() {
   const router = useRouter();
    return (
        <View style={styles.container}>
            <Image source={{ uri: 'https://i.pinimg.com/736x/85/72/58/857258d8d617611194222ce30d5f24c3.jpg' }} style={styles.image} />
            <Text style={styles.title}> Bem Vindo ao React Native!!</Text>
            <Text style={styles.subtitle}>Está é a tela inicial do nosso aplicativo :D</Text>
            <TouchableOpacity>
                <Text style={styles.buttonText}
                onPress={() => router.push('/detalhes')}> Ir para detalhes ^_^</Text>
            </TouchableOpacity>
            <TouchableOpacity>
                <Text style={styles.buttonText}
                onPress={() => router.push('/sobre')}> Saiba Mais ^_^</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#598fd2ff', 
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },

    subtitle: {
        fontSize: 18,
        color: '#0c468dff',
        marginTop: 8,
        fontWeight: '500'
    },

    buttonText: {
        fontSize: 18,
        color: '#fff',
        backgroundColor: '#0c468dff',
        marginTop: 16,
        width: 250,
        padding: 12,
        borderRadius: 8,
        textAlign: 'center',
        fontWeight: '500',
    },

    image: {
        width: 200,
        height: 200,
        marginBottom: 20,
        borderRadius: 8,
        marginVertical: 15,
    }

    
})