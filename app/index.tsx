import Botao from '@/components/Botao'
import styles from '@/constants/styles'
import { Text, View } from 'react-native'
import { useNavigation } from 'expo-router'
import { DrawerActions } from '@react-navigation/native'
import Entypo from '@expo/vector-icons/Entypo'


export default function TelaInicial() {
    const nav = useNavigation()
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
            <Entypo name="wallet" size={120} color="black" />
            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 30, fontWeight: 700 }}>Bem Vindo</Text>
                <Text style={{ fontSize: 20 }}>Carteira Pessoal</Text>
            </View>
            <Botao onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
                <Text style={{ color: '#fff' }}>Acessar</Text>
            </Botao>
        </View>
    )
}