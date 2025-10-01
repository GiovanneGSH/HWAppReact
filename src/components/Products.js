import React from "react";

import { Text, View, StyleSheet, TextInput, TouchableOpacity, Image } from "react-native";

import Icon  from "react-native-vector-icons/FontAwesome";

export default () => {
    return(
        <View style={styles.container}>

            <View style={styles.header}>
                <Icon name="bars" size={35} color="#FFF" style={styles.icon}/>
                <Text style={styles.txtTitulo}>All products</Text>
                <Icon name="cart-plus" size={35} color="#FFF" style={styles.icon}/>
            </View>
            <View style={styles.main}>

                <View style={styles.card}>

                     <Image
                         source={require("../assets/tenis.jpg")}
                         style={styles.tamImg}/>
                    
                    <View style={styles.tituloProd}>

                    <Text style={styles.txtProduto}>Sneakers</Text>                    
                    <Text style={styles.txtSubtitulo}>$29.99</Text>                 
                    
                    </View>
                    
                    <View style={styles.box}>
                        
                    <TouchableOpacity style={styles.btnDetails}>
                        <Text style={styles.txtBranco}>VIEW DETAILS</Text>
                    </TouchableOpacity>
                
                    <TouchableOpacity style={styles.btnCart}>
                        <Text style={styles.txtBranco}>TO CART</Text>
                    </TouchableOpacity>
                        
                    </View>                  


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
        header:{            
            flexDirection: 'row',            
            backgroundColor: '#C3155C',
            width: 'auto',
            height: 65,                       
            padding: 15,  
            justifyContent: "space-between",                    
        },
        txtTitulo:{
            color: '#FFF',
            fontSize: 25,
            fontFamily: 'Sans-serif',
            fontWeight: '800',
        },
        main:{
            flex: 1,            
            justifyContent: 'center',                 
        },
        card:{
            height: 375,
            width: 'auto',            
            boxShadow: '2px 4px 8px 2px rgba(0, 0, 0, 0.2)',
            margin: 35,           
            borderRadius: 10,                                   
        },
        tamImg:{
            height: 230,
            width: "auto",
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
        },
        tituloProd:{
            paddingTop: 15,            
            alignItems: 'center'
        },
        box:{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingLeft: 20,
            paddingRight: 20,
        },
        txtProduto:{
            color: '#000',
            fontSize: 25,
            fontFamily: 'Sans-serif',
            fontWeight: '800',
        },
        txtSubtitulo:{
            fontWeight: '300',
            fontSize: 18,
            marginTop: 2,
        },        
        btnDetails:{
            backgroundColor: '#C3155C', 
            borderRadius: 3,
            width: 110,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 15,  
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.3)',
        },
        btnCart:{
            backgroundColor: '#C3155C', 
            borderRadius: 3,
            width: 110,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 15,  
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.3)',
        },
        txtBranco:{
            color: '#fff',
            fontSize: 15,
            fontWeight: '500',
        }

    }
)