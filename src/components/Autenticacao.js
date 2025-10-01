import React from "react";

import { Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";

export default () => {
    return(
        <View style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.txtTitulo}>Authenticate</Text>
            </View>
            <View style={styles.main}>

                <View style={styles.card}>
                    
                    <Text style={styles.txtSubtitulo}>E-Mail</Text>
                    <TextInput style={styles.input}/>
                    <Text style={styles.txtSubtitulo}>Password</Text>
                    <TextInput style={styles.input}/>

                    <TouchableOpacity style={styles.btnLogin}>
                        <Text style={styles.txtBranco}>LOGIN</Text>
                    </TouchableOpacity>
                
                    <TouchableOpacity style={styles.btnSign}>
                        <Text style={styles.txtBranco}>SWITCH TO SIGN UP</Text>
                    </TouchableOpacity>

            </View>
            </View>
            

        </View>
    )
}

const styles = StyleSheet.create(
    {
        container:{
            flex: 1,            
        },
        main:{
            flex: 1,            
            justifyContent: 'center',                 
        },
        header:{
            backgroundColor: '#C3155C',
            width: 'auto',
            height: 65,
            justifyContent: 'center',
            padding: 15,            
        },
        txtTitulo:{
            color: '#fff',
            fontSize: 25,
            fontFamily: 'Sans-serif',
            fontWeight: '600',
        },
        card:{
            height: 305,
            width: 'auto',            
            boxShadow: '2px 4px 8px 2px rgba(0, 0, 0, 0.2)',
            margin: 35, 
            padding: 25,
            borderRadius: 10,                
        },
        txtSubtitulo:{
            fontWeight: '800',
            fontSize: 15,
            marginTop: 10,
        },
        input:{
            borderBottomWidth: 0.5,
            borderBottomColor: '#000',
        },
        btnLogin:{
            backgroundColor: '#C3155C', 
            borderRadius: 3,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 15,  
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.3)',
        },
        btnSign:{
            backgroundColor: '#FFC100', 
            borderRadius: 3,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 15,  
        },
        txtBranco:{
            color: '#fff',
            fontSize: 15,
            fontWeight: '500',
        }

    }
)