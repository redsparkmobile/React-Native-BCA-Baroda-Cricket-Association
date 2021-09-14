/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ImageBackground,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions
} from 'react-native';

class Menu extends React.Component {
  constructor(props) {
    super(props)
    this.state = {

      data: [

        {
          id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
          title: "SQUARDS",
          image: require("../Images/squads.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d72",
          title: "OFFICE BEARERS",
          image: require("../Images/office_bearers.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "HISTORY",
          image: require("../Images/history.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "COMMITTEE MEMBERS",
          image: require("../Images/commitee_members.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "GALLERY",
          image: require("../Images/gallery.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "DISTRICTS",
          image: require("../Images/districts.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "MOA(GREEN BOOK)",
          image: require("../Images/moa.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "STAFF",
          image: require("../Images/staff.png")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d89",
          title: "AFFILIATES",
          image: require("../Images/affiliates.png")
        },
      ],
    }
  }

  render() {
    const { navigation } = this.props;
    return (
      <View style={{ flex: 1 ,backgroundColor:'white'}}>
        <SafeAreaView style={{backgroundColor:'rgb(235,122,39)'}}/>
        <ScrollView style={{}}>
        <ImageBackground source={require("../Images/menu_background.png")} style={styles.image}>
          <View style={{ flexDirection: 'row', margin: 20,  }}>
            <Image
              style={{ height: 50, width: 50 }}
              source={require("../Images/header_logo.png")}
              resizeMode={'contain'} />
            <Text style={{ color: 'white', fontWeight: 'bold', top: 12, left: 8, fontSize: 20 }}>Baroda Cricket Association</Text>
          </View>

          <View style={{ margin: 20,flex:1}}>
            <FlatList
              data={this.state.data}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item,index }) => (
                // <ImageBackground source={require("../Images/list_background.png")} style={{ padding: 5}} resizeMode={'center'}>
                <TouchableOpacity onPress={()=>{this.clickOnMenuItem(index,navigation)}}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 3, margin: 3 }}>
                    <View style={{ flexDirection: 'row', margin: 0 }}>
                    <Image
                        style={{ height: 40, width: Dimensions.get('window').width ,aspectRatio: 18/2 }}
                        source={require("../Images/list_background.png")}
                        resizeMode={'cover'} />
                      <Image
                        style={{ height: 20, width: 20,position:'absolute',left:7,top: 9}}
                        source={item.image}
                        resizeMode={'contain'} />
                      <Text style={{ textAlign: 'left', top: 12, fontSize: 14, left: 35, color: 'white' ,position:'absolute'}}>{item.title}</Text>
                    </View>
                    <View style={{position:'absolute'}}>
                      <Image
                        style={{ height: 12, width: 12, top: 16,left:Dimensions.get('window').width-80 }}
                        source={require("../Images/right_arrow.png")}
                        resizeMode={'contain'} />
                    </View>
                  </View>
                  </TouchableOpacity>
                // </ImageBackground>
              )}
            />
          </View>
        </ImageBackground>
        </ScrollView>
      </View>
    );
  }

  clickOnMenuItem(index,navigation){
    if(index==0){
      navigation.navigate('Squards')
    }
    if(index==1){
      navigation.navigate('OfficeBearers')
    }
    if(index==2){
      navigation.navigate('History')
    }
    if(index==3){
      navigation.navigate('Committee')
    }
    if(index==4){
      navigation.navigate('Gallery')
    }
    if(index==5){
      navigation.navigate('Districts')
    }
    if(index==6){
      navigation.navigate('Moa')
    }
    if(index==7){
      navigation.navigate('Staff')
    }
    if(index==8){
      navigation.navigate('Affiliates')
    }
  }
};

const styles = StyleSheet.create({
  image: {
    flex: 1,
    opacity: 0.9,
    height:Dimensions.get('window').height
  },
});

export default Menu;
