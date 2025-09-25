import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6'
import Entypo from '@expo/vector-icons/Entypo'



export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: 'Início',
            title: 'Carteira de Documentos',
            drawerIcon: () => (
              <Ionicons name="home-outline" size={18} color="#3A98FF" />
          ),
          }}
        />
         <Drawer.Screen
                    name="form"
                    options={{
                        drawerLabel: 'Cadastro',
                        title: 'Cadastre seus Dados',
                        drawerIcon: () => (
                            <FontAwesome6 name="users-viewfinder" size={18} color="#3A98FF" />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="tabs"
                    options={{
                        drawerLabel: 'Documentos',
                        title: 'Seus Documentos',
                        drawerIcon: () => (
                            <Entypo name="wallet" size={18} color="#3A98FF" />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="stack"
                    options={{
                        drawerLabel: 'Downloads',
                        title: 'Baixe diretamente do GOV',
                        drawerIcon: () => (
                            <Ionicons name="download-outline" size={18} color="#3A98FF" />
                        ),
                    }}
                />
        
      </Drawer>
    </GestureHandlerRootView>
  );
}