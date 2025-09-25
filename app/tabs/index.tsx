import styles from '@/constants/styles'
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native'
import AntDesign from '@expo/vector-icons/AntDesign';

export default function TabInicial() {
    return (
        <View style={styles.centralizado}>
        <View style =  {{alignItems: 'center'}}>
            <AntDesign name="car" size={100} color="black" />
            <Text style ={{fontSize: 20, fontWeight:700}}>
            Carteira Nacional de Habilitação - CNH
            </Text>
          </View>
        </View>
      );
    }
    