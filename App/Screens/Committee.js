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
  View,
  Image,
  Dimensions,
  FlatList,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';

import FastImage from 'react-native-fast-image';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

class Committee extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      data: [],
      isLoading: false,
      keys: '',
      count: 0
    }
  }
  //
  componentDidMount() {
    this.getStaffData();
  }
  getStaffData() {
    //
    this.setState({
      isLoading: true
    })
    var data = new FormData();
    data.append('action', 'get_commitee');
    //
    return new Promise((resolve, reject) => {
      fetch('https://cricketbaroda.com/webservice/sync.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: data
      })
        .then((response) => response.json())
        .then((responseData) => {
          this.setState({
            data: responseData.data.result,
            isLoading: false,
          })
        })
        .catch((err) => {
          reject(err)
          this.setState({
            isLoading: false
          })
        })
    })
  }

  render() {
    const { navigation } = this.props;
    return (

      <View style={{ backgroundColor: 'white', flex: 1 }}>
        <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
        <ScrollView scrollEnabled={(this.state.isLoading==true)?false:true}>
          <View>
            <Image
              style={{ height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
              source={require("../Images/top_orrange_background.png")} />
          </View>
          <View style={{ flexDirection: 'row', top: 20, left: 8 }}>
            <TouchableOpacity onPress={() => { navigation.goBack() }} style={{ padding: 8 }}>
              <Image
                style={{ height: 18, width: 18, top: -6 }}
                source={require("../Images/back_arrow.png")}
                resizeMode={'contain'} />
            </TouchableOpacity>
            <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25 }}>Committee</Text>
          </View>
          

          <View style={{ top: 40, backgroundColor: 'white', margin: 12, marginBottom: 75, elevation: 2, shadowOpacity: 0.3 }}>

          {
            (this.state.isLoading == true) ?
            <SkeletonPlaceholder> 
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width-35} height={30} borderRadius={4}  />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder>
              // <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 2, left: Dimensions.get('window').width / 2 - 10 }} size="large" color="orange" />
              : 
              <FlatList
              data={this.state.data}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => (
                <TouchableOpacity onPress={() => { navigation.navigate('CommitteeDetail', { data: item }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>{item.commitee_type}</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
              )}
            />
          }
            
          </View>
        </ScrollView>
        <SafeAreaView></SafeAreaView>
      </View>
    );
  }
};

const styles = StyleSheet.create({

  text: {
    fontSize: 16
  },
  viewStyle: {
    top: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#D3D3D3',
    margin: 3,
    padding: 8
  },
  imageStyle: {
    height: 15,
    width: 15,
    top: 2
  }
});

export default Committee;
