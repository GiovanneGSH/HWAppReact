import React from "react";
import { Text, StyleSheet,View} from "react-native";



export default () => {
    return(       
        <View style={estilo.container}>
            <Text style={estilo.txtTamPq}>O número 2 é menor que o 100. </Text>
            <Text style={estilo.txtTamMed}>O número 2 é menor que o 100. </Text>
            <Text style={estilo.txtTamGr}>O número 2 é menor que o 100. </Text>        
        </View>
    )
}

const estilo = StyleSheet.create(
    {
        container: {
            margin: 20
        },        
        txtTamPq: {
            fontSize: 25,
            fontStyle: 'italic',
        },
        txtTamMed:{
            fontSize: 35,
            color: 'chartreuse',
            fontWeight: 'bold',
        },
        txtTamGr:{
            fontSize: 50,
            color: 'darkblue',            
        },
        
    }
);