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
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

import HTML from "react-native-render-html";
import FastImage from 'react-native-fast-image'

class NewsDetail extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      data: this.props.route.params.data
    }
  }
  render() {

    const { navigation } = this.props;
    const htmlContent = this.state.data.post_content;

    return (
      <View style={{ backgroundColor: 'white', elevation: 2, flex: 1 }}>
        <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
        <ScrollView  style={{marginBottom:30}}>
          <View style={{flex:1}}>
          {/* <Image
              style={{ height: Dimensions.get('window').height / 6, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
              source={require("../Images/top_orrange_background.png")} /> */}

          <View style={{ flexDirection: 'row', top: 0, left: 0,backgroundColor:'rgb(235,122,39)' ,paddingVertical:10}}>
            <TouchableOpacity onPress={() => { navigation.goBack() }} style={{ padding: 8, }}>
              <Image
                style={{ height: 18, width: 18, top: -6 }}
                source={require("../Images/back_arrow.png")}
                resizeMode={'contain'} />
            </TouchableOpacity>
            <Text style={{ color: 'white', fontWeight: 'bold', top: -3, fontSize: 20, left: 0, width: Dimensions.get('window').width - 40 }}>{this.state.data.post_title}</Text>
          </View>

          <View style={{ padding: 16, marginBottom: 0, top: 0, elevation: 2 }}>
            <HTML
              style={{ left: 10}}
              source={{ html: htmlContent }}
              tagsStyles={{
                span: { fontSize: 14 },
                p: {
                  fontSize: 14, padding: 0,
                },
              }}
              baseFontStyle={{ fontSize: 14, padding: 10, }}
            />

            {(this.state.data.table_content != false && this.state.data.table_content != undefined)  ?
              <HTML
                style={{ left: 10 }}
                source={{ html: this.state.data.table_content.table_fields }}
                tagsStyles={{
                  span: { fontSize: 14 },
                  p: {
                    fontSize: 14, padding: 0,
                  },
                }}
                baseFontStyle={{ fontSize: 14, padding: 10, }}
              /> 
              :null
            }

            <View style={{height:Dimensions.get('window').height}}>
              {(this.state.data.post_image != false) ?

                  <FastImage
                        style={{ height: '100%'}}
                        source={{ uri: this.state.data.post_image }}
                        resizeMode={FastImage.resizeMode.stretch}
                      /> 

                // <Image style={{ height: '100%'}}
                //   source={{ uri: this.state.data.post_image }}
                //   resizeMode={'stretch'} />
                  :null
              }
              </View>

            <View style={{ top: 50, marginBottom: 70, justifyContent: 'flex-end' }}>
              <Text style={{ color: 'grey', }}>Regards,</Text>
              <Text style={{ color: 'grey', top: 5 }}>Baroda Cricket Association,</Text>
              <Text style={{ color: 'grey', top: 10 }}>Contact: 0265-2336625/26/27 </Text>
            </View>
          </View>
          </View>
        </ScrollView>
        <SafeAreaView></SafeAreaView>
      </View>

    );
  }
};

const styles = StyleSheet.create({

  // scrollView: {
  //   height: '20%',
  //   margin: 0,
  //   alignSelf: 'center',
  //   padding: 0,
  // },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightgrey',
    paddingBottom: 50
  },
  scrollView: {
    // my outer views have flex:1 so no flex needed here
    alignItems: "center",
    justifyContent: "center", // or whatever you want
    width: "100%",
    // height: Platform.OS === "android" ? height * 1.3 : height,
    // if it was just "height", there would be no extra space to scroll on android
  },
});

export default NewsDetail;
