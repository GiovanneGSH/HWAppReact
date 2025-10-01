import React from "react";
import { View, Text } from "react-native";

import Estilo from "../components/estilo";

export default () => {
    return(
        <View style={{flex:1, flexDirection:"Column", backgroundColor: "lightgray"}}>
            <View style={{
                flex:1,
                width: "auto",
                height: "auto",
                backgroundColor: "red",
                alignItems: "center",

            }}
            >
                <Text style={{color:"white", fontSize: 25}}>Título da Página</Text>
                <Text style={Estilo.txtGrande}>Subtítulo da Página</Text>
            </View>
            

            <View style={{
                flex:2,
                width: "auto",
                height: "auto",
                backgroundColor: "blue"
            }}
            >
                <View style={{alignSelf:"center",                    
                    flex:0,
                    width:"110",
                    height: "110",
                    backgroundColor: "yellow",
                    
                    alignItems: "center",
                    justifyContent: "center",
                    
                }}>

                    <Text>Amarelo</Text>

                </View>
                                
                <View style={{alignSelf:"flex-end",
                    flex:0,
                    alignItems: "baseline",
                    width:"110",
                    height: "110",
                    backgroundColor: "orange",

                    alignItems: "center",
                    justifyContent: "center",
                }}>

                     <Text>Laranja</Text>   

                </View>

                <View style={{alignSelf:"flex-start",                   
                    flex:0,
                    width:110,
                    height: 108,
                    backgroundColor: "lightblue",

                    alignItems: "center",
                    justifyContent: "center",
                }}>

                    <Text>Azul Claro</Text> 

                </View>
            </View>

            <View style={{
                flex:2,
                width: "auto",
                height: "auto",
                backgroundColor: "green"
            }}>

                 <View style={{alignSelf:"center",                    
                    flex:0,
                    width:110,
                    height: 100,
                    backgroundColor: "red",

                    alignItems: "center",
                    justifyContent: "center",
                    
                }}>

                     <Text>Vermelho</Text>   

                </View> 
                
                <View style={{alignSelf:"flex-end",                    
                    flex:0,
                    alignItems: "baseline",
                    width:110,
                    height: 100,
                    backgroundColor: "white",

                    alignItems: "center",
                    justifyContent: "center",
                }}>

                     <Text>Branco</Text>   

                </View>                 

                <View style={{alignSelf:"flex-start",                   
                    flex:0,
                    width:110,
                    height: 108,
                    backgroundColor: "purple",

                    alignItems: "center",
                    justifyContent: "center",
                }}>

                     <Text>Roxo</Text>   

                </View>               
            
            </View>

            <View style={{flexDirection: "row", 
            flex: 0,
            width: "auto",
            height: 100,
            backgroundColor: "gray",                   
            }}>

                <View style={{                   
                    flex:0,
                    width:110,
                    height: 65,
                    backgroundColor: "lightgreen",
                    justifyContent: "flex-end"                                      
                }}>              

                </View>   

                <View style={{                   
                    flex:2,
                    width:110,
                    height: 65,
                    backgroundColor: "yellow", 
                    alignItems:"baseline"                   
                }}>                   

                </View>                            

                <View style={{                   
                    flex:0,
                    width:110,
                    height: 65,
                    backgroundColor: "lightblue",                   
                }}>

                </View>     

                <View style={{                   
                    flex:0,
                    width:110,
                    height: 65,
                    backgroundColor: "white",                  
                }}>
                                    
                </View>  

            </View>


        </View>
    )
}