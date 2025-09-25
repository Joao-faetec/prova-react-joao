import { Text, TextInput, View } from 'react-native'
import Botao from '@/components/Botao'
import Cpf from '@/utils/Cpf'
import styles from '@/constants/styles'
import useFormUsuario from '@/hooks/useFormUsuario'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6'

export default function TelaFormulario() {
    const { usuario, erros, setUsuario, salvar } = useFormUsuario()

    return (
        <View style={styles.centralizado}>
            <FontAwesome6 name="users-viewfinder" size={80} color="black" />
             <Text style={{ fontSize: 20, fontWeight: '700' }}>Registre aqui seus dados</Text>
            <TextInput
                placeholder="Nome"
                value={usuario.nome ?? ''}
                style={[styles.input, erros.nome && styles.inputError]}
                onChangeText={(nome) => setUsuario({ ...usuario, nome })}
            />
            {erros.nome && <Text style={{ color: 'red' }}>{erros.nome}</Text>}

            <TextInput
                placeholder="Cpf"
                value={usuario.cpf ?? ''}
                style={styles.input}
                keyboardType="phone-pad"
                onChangeText={(cpf) => setUsuario({ ...usuario, cpf: Cpf.formatar(cpf) })}
            />

            <Botao onPress={salvar}>
                <Text style={{ color: '#fff' }}>Salvar</Text>
            </Botao>
        </View>
    )
}