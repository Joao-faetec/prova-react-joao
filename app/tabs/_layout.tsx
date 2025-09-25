import { Ionicons } from '@expo/vector-icons'
import { Tabs, useNavigation } from 'expo-router'



export default function Layout(props: any) {
    const nav: any = useNavigation()

    function icone(nome: any) {
        return (props: any) => (
            <Ionicons name={nome} size={18} color={props.focused ? '#3A98FF' : '#000'} />
        )
    }

    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'CNH',
                    tabBarIcon: icone('car'),
                }}
            />
            <Tabs.Screen
                name="cursos"
                options={{
                    title: 'CT',
                    tabBarIcon: icone('folder'),
                }}
            />
            <Tabs.Screen
                name="config"
                options={{
                    title: 'Mais',
                    tabBarIcon: icone('cloud'),
                }}
            />
            
        </Tabs>
    )
}