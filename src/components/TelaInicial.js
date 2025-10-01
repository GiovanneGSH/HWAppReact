import React from "react";

import { Text, View, Button, StyleSheet, Image, TouchableOpacity} from "react-native";


import estilo from "./estilo";


export default () => {
    return(
        <View style={styles.container}>

            <Image
            source={require("../assets/logor.png")}
            style={styles.tamImg}            
            />

            <Text style={styles.titulo}>Login Template</Text>
            <Text style={styles.subtitulo}>The easiest way to start with your amazing application.</Text>
            
            <TouchableOpacity style={styles.btnRoxo}>                                
               <Text style={styles.txtBranco}>LOGIN</Text>                                 
            </TouchableOpacity> 

            <TouchableOpacity style={styles.btnBranco}>                                
               <Text style={styles.txtRoxo}>SIGN UP</Text>                                 
            </TouchableOpacity> 

            
        </View>
    )
}

const styles = StyleSheet.create({
    container:{ 
        flex: 1,
        justifyContent: "center",
        margin: 30,              
    },
    tamImg:{
        width:160,
        height:150,
        alignSelf: "center",
    },  
    titulo:{
        color:"#560CCE", 
        fontSize:30, 
        fontWeight:"bold", 
        margin: 10,
        alignSelf: "center",
    },
    subtitulo:{
        fontSize:25, 
        fontWeight:"400", 
        marginBottom: 20,
        alignSelf: "center",
        textAlign: "center",
    },
    btnRoxo:{   
       borderWidth: 2,
       borderRadius: 5, 
       borderColor: "#560CEE",              
       margin: 25,
       backgroundColor: "#560CEE",
       width: 370,
       height: 75,  
       padding: 20, 
       alignSelf: "center",         
   },
    txtBranco:{
       color: "#FFF",
       fontWeight: "bold",
       fontSize: 20,
       textAlign: "center",
   },
    btnBranco:{   
       borderWidth: 1.5,
       borderRadius: 5, 
       borderColor: "#c5c5c5ff",              
       width: 370,
       height: 75,  
       padding: 20,  
       alignSelf: "center",  
   },
    txtRoxo:{
       color: "#560CEE",
       fontWeight: "bold",
       fontSize: 20,
       textAlign: "center",
   },    
});