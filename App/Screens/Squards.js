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

class Squards extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      manData: '',
      womanData: '',
      isLoading: false,
      isWomenSelected: false,
    }
  }
  //
  componentDidMount() {
    this.getData();
  }
  getData() {
    //
    this.setState({
      isLoading: true
    })
    var data = new FormData();
    data.append('action', 'get_squads');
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
            manData: responseData.data.result.Men,
            womanData: responseData.data.result.Women,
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
      
        <View style={{flex: 1, backgroundColor: 'white' }}>
          <ScrollView>
          <SafeAreaView style={{  backgroundColor: 'rgb(235,122,39)' }}/>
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
            <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25 }}>Squards</Text>
          </View>

          <View style={{
            flexDirection: 'row', top: 50, justifyContent: 'space-between', width: Dimensions.get
              ('window').width / 2 + 100, alignSelf: 'center', padding: 5
          }}>
            <TouchableOpacity onPress={() => { this.setState({ isWomenSelected: false }) }}>
              <View style={[styles.manWomanViewStyle, { backgroundColor: (this.state.isWomenSelected == false) ? 'white' : 'transparent' }]}>
                <Text style={{ color: (this.state.isWomenSelected == false) ? 'orange' : 'white', textAlign: 'center', fontSize: 13, padding: 5 }}>Man</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { this.setState({ isWomenSelected: true }) }}>
              <View style={[styles.manWomanViewStyle, { backgroundColor: (this.state.isWomenSelected == true) ? 'white' : 'transparent' }]}>
                <Text style={{ color: (this.state.isWomenSelected == true) ? 'orange' : 'white', textAlign: 'center', fontSize: 13, padding: 5 }}>Woman</Text>
              </View>
            </TouchableOpacity>
          </View>
          
            
            
              {/* // <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 2, left: Dimensions.get('window').width / 2 - 10 }} size="large" color="orange" />
              : */}
              <View style={{ top: Dimensions.get('window').height / 12, backgroundColor: 'white', margin: 12, marginBottom: 135,shadowOpacity:0.3, elevation: 2 }}>
                {(this.state.isLoading == true) ?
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
                
                

              </SkeletonPlaceholder>
              :
              <FlatList
                data={(this.state.isWomenSelected == false) ? this.state.manData : this.state.womanData}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                  <TouchableOpacity onPress={() => { navigation.navigate('SquardsDetail', { data: item }) }}>
                    <View style={styles.viewStyle}>
                      <Text style={styles.text}>{item.squad_name}</Text>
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
        </View>
    );
  }
};

const styles = StyleSheet.create({

  text: {
    fontSize: 16
  },
  viewStyle: {
    top:3,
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
  },
  manWomanViewStyle: {
    borderColor: 'white',
    borderRadius: 15,
    borderWidth: 1,
    width: 120,
  }
});

export default Squards;
