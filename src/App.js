import React from "react";
import { Text, StyleSheet, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import LarguraAltura from "./components/LarguraAltura";

import Quadrado from "./components/Quadrado";

import Imagens from "./components/Imagens";

// import TelaInicial from "./components/TelaInicial";

// import Home, {Home01, Home02} from "./components/Home";

// import MaximoMinimo from "./components/MaximoMinimo";

// import CaixaInputIcon from "./components/CaixaInputIcon";

import Autenticacao from "./components/Autenticacao";

import Products from "./components/Products";

import Cart from "./components/Cart";

export default function App() {     
        return(              
            
 
        <SafeAreaView style={styles.container}>
           
            {/* <Text>Olá React Native!</Text>
            <Home/>
            <Home01/>
            <Home02/> */}
            {/* <MaximoMinimo/> */}
            {/* <Quadrado/> */}
            {/* <LarguraAltura/> */}
            {/* <Imagens/> */}
            {/* <TelaInicial/> */}
            {/* <CaixaInputIcon/> */}


            {/* APP SHOP */}

            {/* <Autenticacao/>            */}
                
            {/* <Products/> */}

            <Cart/>            
                        

        </SafeAreaView>
    )
}

const styles = StyleSheet.create(
    {
          container: {
            flex: 1,                                
    },
}
);
