import Botao from '@/components/Botao';
import styles from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';


export default function TelaInicial() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
            <Ionicons name = "laptop-outline" size={100} color="#000000"/>
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Baixar documentos</Text>
            <Botao>
                <Link href="https://www.gov.br/pt-br" style={{ color: '#fff' }}>
                    Ir para Downloads
                </Link>
            </Botao>
            
        </View>
    );
}