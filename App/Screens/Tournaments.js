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
  Image,
  TouchableOpacity,
  Dimensions
} from 'react-native';

import WebView from 'react-native-webview';


class Tournaments extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      isFromLiveResult: (this.props.route.params != undefined) ? this.props.route.params.isFromLiveResult : null
    }
  }

  render() {
    const { navigation } = this.props
    return (

      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
        <View>
          <Image style={{
            height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width,
            position: 'absolute', top: -12
          }}
            source={require("../Images/top_orrange_background.png")}
          />
        </View>
        <View style={{ flexDirection: 'row', top: 20, left: 8 }}>
          <TouchableOpacity onPress={() => { navigation.goBack() }} style={{ padding: 8 }}>
            <Image
              style={{ height: 18, width: 18, top: -6 }}
              source={require("../Images/back_arrow.png")}
              resizeMode={'contain'} />
          </TouchableOpacity>
          <Text style={{ color: 'white', fontWeight: 'bold', top: -5, fontSize: 20, left: 10 }}>Tournaments</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: 'white', elevation: 2,shadowOpacity:0.3, top: 30, margin: 10, marginBottom: 35 }}>
          <WebView source={{
            uri:
              (this.state.isFromLiveResult != null) ?
                'https://cricheroes.in/live-matches'
                :
                'https://cricheroes.in/tournament/265632/U-19-Late-Jaisinghrao-Surve-One-Day-Tournament-2021-22'
          }} />
        </View>
      </View>
    );
  }
};

const styles = StyleSheet.create({
});

export default Tournaments;
