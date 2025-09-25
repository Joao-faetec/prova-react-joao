import Botao from '@/components/Botao';
import styles from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6'

export default function TelaConfiguracoes() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
            <FontAwesome6 name="users-viewfinder" size={80} color="black" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Outros Documentos</Text>
            </View>
    );
}