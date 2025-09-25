import styles from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function TelaCursos() {
    return (
        <View style={[styles.centralizado, { gap: 10 }]}>
            <MaterialIcons name="work" size={120} color="black" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Carteira de Trabalho</Text>
        </View>
    );
}