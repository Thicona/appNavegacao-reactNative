import { View, Text, StyleSheet, TouchableOpacity, Image, DevSettings } from "react-native";
import { router, useRouter } from "expo-router"; 
export default function Detalhes() {
   
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tela de Detalhes</Text>
            <Image source={{ uri: 'https://i.pinimg.com/736x/05/68/3a/05683aeb097a8bd78d46dddc1c5c3829.jpg' }} style={styles.image} />
            <Text style={styles.description}>Aqui estão os detalhes do nosso aplicativo :D</Text>
            <TouchableOpacity>
                <Text style={styles.buttonText} onPress={() => router.back()}> Voltar para Home ^_^</Text>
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

    description: {
        fontSize: 17,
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
