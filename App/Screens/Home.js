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
  Dimensions,
  Image,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';

import Orientation from 'react-native-orientation-locker';
import FastImage from 'react-native-fast-image';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import PushNotification from 'react-native-push-notification'
import DeviceInfo from 'react-native-device-info';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

class Home extends React.Component {
  constructor(props) {
    super(props)
    this.state = {

      isLoading: false,
      activeSlide: 0,
      firebaseToken: '',
      deviceType: '',
      deviceId: '',


      data: [
        {
          id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
          title: "U-19 Baroda team",
          image: require("../Images/home_banner.jpg")

        },
        {
          id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
          title: "U-19 Baroda team",
          image: require("../Images/home_banner.jpg")
        },
        {
          id: "58694a0f-3da1-471f-bd96-145571e29d72",
          title: "U-19 Baroda team",
          image: require("../Images/home_banner.jpg")
        },
      ],
      homeFlatlistData: [
        {
          id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
          title: "TOURNAMENTS",
          image: require("../Images/tournaments.png")
        },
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
      ],
      newsData: '',
      hallOfFameData: ''
    }
  }
  componentDidMount() {
    Orientation.lockToPortrait();
    this.setState({ deviceType: (Platform.OS == 'ios') ? 'ios' : 'android', deviceId: DeviceInfo.getUniqueId() })
    this.getFirebaseToken();
    this.getFameData();
    this.getLatestNewsData();
  }

  getFirebaseToken() {
    var that = this;
    const { navigation } = this.props;
    PushNotification.configure({
      onRegister: function (token) {
        console.log('TOKEN------------------', token.token)
        that.setState({ firebaseToken: token.token })
        // alert(JSON.stringify(token.token))
        if (token.token != 0) {

          //Sending token to API

          var data = new FormData();
          data.append('action', 'get_notification');
          data.append('device_id', that.state.deviceId);
          data.append('device_token', that.state.firebaseToken);
          data.append('device_type', that.state.deviceType);
          //
          console.log('Sending DATA -- ' + JSON.stringify(data))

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
                // alert(JSON.stringify(responseData))
                console.log(JSON.stringify(responseData))
                that.setState({
                  isLoading: false
                })
              })
              .catch((err) => {
                reject(err)
                that.setState({
                  isLoading: false
                })
              })
          })
        }
      },
      // (required) Called when a remote or local notification is opened or received
      onNotification: function (notification) {
        console.log('REMOTE NOTIFICATION ==>', notification)
        // process the notification here
        navigation.navigate('News')
      },
      // Android only: GCM or FCM Sender ID
      senderID: '433483085051',
      popInitialNotification: true,
      requestPermissions: true
    })
  }

  getFameData() {
    //
    this.setState({
      isLoading: true
    })
    var data = new FormData();
    data.append('action', 'get_fame');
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
          // alert(JSON.stringify(responseData.data.result));
          this.setState({
            hallOfFameData: responseData.data.result,
            isLoading: false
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
  //
  getLatestNewsData() {
    //
    this.setState({
      isLoading: true
    })
    var data = new FormData();
    data.append('action', 'get_latestnews');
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
          // alert(JSON.stringify(responseData.data.result));
          this.setState({
            newsData: responseData.data.result,
            isLoading: false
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

  _renderItem = ({ item, index }) => {
    return (
      <View >
        <Image style={{ height: 300, width: Dimensions.get('window').width - 30, left: 13 }}
          source={require("../Images/home_banner.jpg")}
          resizeMode={'contain'} />
      </View>
    );
  }

  render() {
    const { navigation } = this.props;
    return (
      <View style={{ flex: 1 }}>
        <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
        <ScrollView style={{ paddingBottom: 20, flex: 1 }}>

          <View stye={{ flexDirection: 'column' }}>
            <View>
              <Image
                style={{ height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
                source={require("../Images/top_orrange_background.png")}
              />
            </View>
            <View style={{ flexDirection: 'row', position: 'absolute', margin: 13, justifyContent: 'space-between', width: Dimensions.get('window').width - 30 }}>
              <View style={{ flexDirection: 'row', padding: 0 }}>
                <Image
                  style={{ height: 35, width: 35, top: 3 }}
                  source={require("../Images/header_logo.png")}
                  resizeMode={'contain'} />
                <Text style={{ color: 'white', fontWeight: 'bold', top: 8, left: 5, fontSize: 17, right: 20 }}>Baroda Cricket Association</Text>
              </View>
              <TouchableOpacity onPress={() => { navigation.navigate('Tournaments', { isFromLiveResult: true }) }}>
                <View style={[styles.viewAllViewStyle, { width: 85, top: 5, left: 5 }]}>
                  <Text style={styles.viewAllTextStyle}>Live Result</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={{ top: 50, justifyContent: 'center', padding: 5 }}>
              <Carousel
                layoutCardOffset={9}
                renderItem={this._renderItem}
                data={this.state.homeFlatlistData}
                onSnapToItem={(index) => this.setState({ activeSlide: index })}
                sliderWidth={Dimensions.get('window').width - 20}
                itemWidth={Dimensions.get('window').width - 20}
                inactiveSlideShift={0}
                useScrollView={true}
                autoplay={true}
                loop={true}>
              </Carousel>
              <Pagination
                dotsLength={this.state.homeFlatlistData.length}
                activeDotIndex={this.state.activeSlide}
                containerStyle={{ paddingVertical: 7, bottom: 25 }}
                dotContainerStyle={{ marginHorizontal: 2, }}
                dotStyle={{
                  width: 12,
                  height: 12,
                  marginHorizontal: 0,
                  borderRadius: 6,
                  backgroundColor: 'rgb(235,122,39)'
                }}
                inactiveDotStyle={{
                  width: 12,
                  height: 12,
                  backgroundColor: 'black',
                  borderRadius: 6,
                }}
                inactiveDotOpacity={0.4}
                inactiveDotScale={0.6}
              />
              {/* <Image style={{ height: 300, width: Dimensions.get('window').width - 30, left: 13 }}
                 source={require("../Images/home_banner.jpg")}
                 resizeMode={'contain'} /> */}
            </View>

            {/* <View style={{ top: 25 }}>
               <FlatList
                 data={this.state.data}
                 keyExtractor={(item) => item.id}
                 horizontal={true}
                 showsHorizontalScrollIndicator={false}
                 renderItem={({ item }) => (
                   <View style={{ padding: 3 }}>
                     <Image
                       style={{ height: 100, width: Dimensions.get('window').width / 2 - 10 }}
                       source={item.image}
                       resizeMode={'contain'} />
                     <Text style={{ textAlign: 'center', top: 5 }}>{item.title}</Text>
                   </View>
                 )}
               />
             </View> */}

            <View style={{ margin: 12, top: 20 }}>

            {(this.state.isLoading==true)?
              <SkeletonPlaceholder> 
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                <SkeletonPlaceholder.Item width={20} height={20} left={10}/>
                <SkeletonPlaceholder.Item marginLeft={20}>
                <SkeletonPlaceholder.Item width={Dimensions.get('window').width-50} height={25} borderRadius={4}  />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                <SkeletonPlaceholder.Item width={20} height={20} left={10}/>
                <SkeletonPlaceholder.Item marginLeft={20}>
                  <SkeletonPlaceholder.Item width={Dimensions.get('window').width-50} height={25} borderRadius={4}  />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                <SkeletonPlaceholder.Item width={20} height={20} left={10}/>
                <SkeletonPlaceholder.Item marginLeft={20}>
                <SkeletonPlaceholder.Item width={Dimensions.get('window').width-50} height={25} borderRadius={4}  />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                <SkeletonPlaceholder.Item width={20} height={20} left={10}/>
                <SkeletonPlaceholder.Item marginLeft={20}>
                <SkeletonPlaceholder.Item width={Dimensions.get('window').width-50} height={25} borderRadius={4}  />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
            :
              <FlatList
                data={this.state.homeFlatlistData}
                renderItem={({ item, index }) => (
                  // <ImageBackground source={require("../Images/list_background.png")} style={{padding: 3 }} resizeMode={'contain'}>
                  <TouchableOpacity onPress={() => { this.onHomeFlatListOnPressFunction(index, navigation) }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 3, margin: 3 }}>
                      <View style={{ flexDirection: 'row', margin: 0 }}>
                        <Image
                          style={{ height: 40, width: Dimensions.get('window').width, aspectRatio: 18 / 2 }}
                          source={require("../Images/list_background.png")}
                          resizeMode={'cover'} />
                        <Image
                          style={{ height: 20, width: 20, position: 'absolute', left: 7, top: 9 }}
                          source={item.image}
                          resizeMode={'contain'} />
                        <Text style={{ textAlign: 'left', top: 12, fontSize: 14, left: 35, color: 'white', position: 'absolute' }}>{item.title}</Text>
                      </View>
                      <View style={{ position: 'absolute' }}>
                        <Image
                          style={{ height: 12, width: 12, top: 16, left: Dimensions.get('window').width - 60 }}
                          source={require("../Images/right_arrow.png")}
                          resizeMode={'contain'} />
                      </View>
                    </View>
                  </TouchableOpacity>
                  // </ImageBackground>
                )}
              />
                }
            </View>
            <View style={{ flexDirection: 'row', top: 10, margin: 15, justifyContent: 'space-between', width: Dimensions.get('window').width - 30 }}>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Text style={{ color: 'grey', fontWeight: 'bold', top: 3, left: 0, fontSize: 15 }}>Latest News</Text>
                  <Image
                    style={{ height: 1, width: 15, top: 5 }}
                    source={require("../Images/list_background.png")}
                  />
                </View>
              </View>
              <TouchableOpacity onPress={() => {(this.state.isLoading==false)? navigation.navigate('News'):null }}>
                <View style={styles.viewAllViewStyle}>
                  <Text style={styles.viewAllTextStyle}>View All</Text>
                </View>
              </TouchableOpacity>
            </View>
            {
              (this.state.isLoading == true) ?
              <SkeletonPlaceholder> 
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={20}>
                <SkeletonPlaceholder.Item width={110} height={100} left={20}/>
                <SkeletonPlaceholder.Item marginLeft={40}>
                  <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4}  />
                  <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4}/>
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={20}>
                <SkeletonPlaceholder.Item width={110} height={100} left={20}/>
                <SkeletonPlaceholder.Item marginLeft={40}>
                  <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4}  />
                  <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4}/>
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item flexDirection="row" marginTop={20}>
                <SkeletonPlaceholder.Item width={110} height={100} left={20}/>
                <SkeletonPlaceholder.Item marginLeft={40}>
                  <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4}  />
                  <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4}/>
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
                //  <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 2, left: Dimensions.get('window').width / 2.3 }} size="large" color="orange" />
                :
                <View style={{ margin: 12, top: 10, backgroundColor: (this.state.isLoading == true) ? 'transparent' : 'white', elevation: 2, height: 340 }}>
                  <FlatList
                    data={this.state.newsData.slice(0, 3)}
                    renderItem={({ item }) => (
                      <TouchableOpacity onPress={() => { navigation.navigate('NewsDetail', { data: item }) }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                          <View style={{ height: 110, width: Dimensions.get("window").width, flex: 0.5, left: 10, top: 10 }}>
                            {(item.post_image != false) ?
                              <Image
                                style={{ height: 100, width: Dimensions.get("window").width / 3, left: 5 }}
                                source={{ uri: item.post_image }}
                                resizeMode={'contain'} />
                              :
                              <Image
                                style={{ height: 100, width: Dimensions.get("window").width / 3, borderColor: 'grey', borderWidth: 1 }}
                                source={require('../Images/default_image.png')}
                                resizeMode={'contain'} />
                            }
                          </View>
                          <View style={{ flex: 0.5, top: 5, right: 20 }}>
                            <Text style={{ textAlign: 'left', top: 3, fontSize: 15, color: 'white', color: 'grey', right: 3 }}>{item.post_title}</Text>
                            <Text style={{ textAlign: 'left', fontSize: 13, color: 'white', color: 'orange', right: 3, top: 10 }}>{item.post_date}</Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                    )}
                  />
                </View>
            }
            <View style={{ flexDirection: 'row', top: 10, margin: 15, justifyContent: 'space-between', width: Dimensions.get('window').width - 30 }}>
              <View style={{ flexDirection: 'row' }}>
                <View>
                  <Text style={{ color: 'grey', fontWeight: 'bold', top: 3, left: 0, fontSize: 15 }}>Hall Of Fame</Text>
                  <Image
                    style={{ height: 1, width: 15, top: 5 }}
                    source={require("../Images/list_background.png")}
                  />
                </View>
              </View>
              <TouchableOpacity onPress={() => { (this.state.isLoading==false)?navigation.navigate('HallOfFame', { data: this.state.hallOfFameData }):null }}>
                <View style={styles.viewAllViewStyle}>
                  <Text style={styles.viewAllTextStyle}>View All</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={{ margin: 12, top: 10, backgroundColor: 'white', elevation: 2 }}>
            { (this.state.isLoading==true)?
              <SkeletonPlaceholder> 
                  <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                    <SkeletonPlaceholder.Item width={110} height={100} left={10}/>
                    <SkeletonPlaceholder.Item marginLeft={20}>
                      <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4}  />
                      <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4}/>
                    </SkeletonPlaceholder.Item>
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder>
              :
              <FlatList
                data={(this.state.hallOfFameData.length >= 3) ? this.state.hallOfFameData.slice(0, 3) : this.state.hallOfFameData}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                  <TouchableOpacity onPress={() => { navigation.navigate('HallOfFameDetail', { data: item }) }}>
                    <View style={{ padding: 8, flexDirection: 'row', flex: 1, width: Dimensions.get('window').width / 2 + 130 }}>
                      <Image
                        style={{ height: 100, width: 120, borderColor: 'grey', borderWidth: 1, padding: 5 }}
                        source={{ uri: (item.post_image) ? item.post_image : null }} />

                      {/* <FastImage
                         style={{ height: 100, width: 120, borderColor: 'grey', borderWidth: 1, padding: 5 }}
                         source={{ uri: item.post_image }}
                         resizeMode={FastImage.resizeMode.cover}
                       /> */}

                      <View style={{ padding: 3, left: 5 }}>
                        <Text style={[styles.hallofFameTagTestyStyle, { width: 180 }]}>{item.post_title}</Text>

                        {(item.Career_years != '') ?
                          <Text>
                            <Text style={styles.hallofFameTagTestyStyle}>Career Years: </Text>
                            <Text style={styles.hallOfFameTextStyle}>{item.Career_years}</Text>
                          </Text>
                          : null
                        }

                        {(item.Domestic_matches != '') ?
                          <Text>
                            <Text style={styles.hallofFameTagTestyStyle}>Domestic Matches: </Text>
                            <Text style={styles.hallOfFameTextStyle}>{item.Domestic_matches}</Text>
                          </Text>
                          : null
                        }

                        {(item.International_matches != '') ?
                          <Text>
                            <Text style={styles.hallofFameTagTestyStyle}>International Matches: </Text>
                            <Text style={styles.hallOfFameTextStyle}>{item.International_matches}</Text>
                          </Text>
                          : null
                        }

                      </View>
                    </View>
                  </TouchableOpacity>
                )}
              />
                      }
            </View>
          </View>
        </ScrollView>
      </View>



    );
  }

  onHomeFlatListOnPressFunction = (index, navigation) => {
    if (index == 0) {
      navigation.navigate('Tournaments')
    }
    if (index == 1) {
      navigation.navigate('Squards')
    }
    if (index == 2) {
      navigation.navigate('OfficeBearers')
    }
    if (index == 3) {
      navigation.navigate('History')
    }
  }
};

const styles = StyleSheet.create({
  hallOfFameTextStyle: {
    fontSize: 11,
    color: 'grey',
    textTransform: 'uppercase'

  },
  hallofFameTagTestyStyle: {
    textAlign: 'left',
    fontSize: 13,
    color: 'grey',
    fontWeight: 'bold'
  },
  viewAllViewStyle: {
    backgroundColor: 'green',
    borderRadius: 5,
    height: 30,
    padding: 5,
    width: 70
  },
  viewAllTextStyle: {
    color: 'white',
    textAlign: 'center'
  }
});

export default Home;
