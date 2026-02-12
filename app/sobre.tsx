import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView  } from "react-native";
import { router, useRouter } from "expo-router";
export default function Sobre() {
    return (
         <ScrollView style={styles.mainContainer}>
        <View style={styles.container}>
            <Text style={styles.title}> Saiba Mais Sobre </Text> 
            <Image source={{ uri: 'https://scontent.xx.fbcdn.net/v/t1.15752-9/368508635_267821369558761_1427976552435895056_n.png?_nc_cat=104&ccb=1-7&_nc_sid=9f807c&_nc_ohc=rWI3CfgE6N0Q7kNvwGhLdOc&_nc_oc=AdklHgHbm7d2JdLtw-f3E8M7YF5KUaAMO7kNxWsMv-MMzEXz6kpx73zvvfeqNRZnMIhYBnduHAibtbJgLVzWpPMb&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&oh=03_Q7cD4gGVFQmHnQ6urvYtHkm18O1ZUcbFffyxidi7hywOO9cEpg&oe=69B57C33' }} style={styles.image} />
            <Text style={styles.description}>Esse é o meu primeiro projeto em React Native com Expo e a simplicidade ajuda muito. O React Native garante que o app seja nativo, enquanto o Expo remove toda aquela complexidade de configuração inicial. Consigo testar tudo direto no meu celular via QR Code, focando apenas no que importa: o código :3</Text>
            <Text style={styles.textThanks}> Obrigado por visitar!</Text> <Image source={{ uri: 'https://i.pinimg.com/736x/e1/0c/01/e10c014001c95fae012ad71fcda3907c.jpg' }} style={styles.imagebay} />
            <TouchableOpacity>
                <Text style={styles.buttonText} onPress={() => router.back()}> Voltar para Home ^_^</Text>
            </TouchableOpacity>
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({

    mainContainer: {
    flex: 1,
    backgroundColor: '#ece3e3ff',
  },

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

    textThanks: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginTop: 16,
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

    imagebay: {
        width: 100,
        height: 100,
        marginBottom: 20,
        borderRadius: 8,
        marginVertical: 15,
    },

    image: {
        width: 200,
        height: 200,
        marginBottom: 20,
        borderRadius: 8,
        marginVertical: 15,
    }
    
})

