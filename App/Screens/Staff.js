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

class Staff extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      staffData: [],
      isLoading: false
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
    data.append('action', 'get_stuff');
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
          // alert(JSON.stringify(responseData.data.result.curators));
          this.setState({
            staffData: responseData.data.result,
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

  render() {
    const { navigation } = this.props;
    return (

      <View style={{ backgroundColor: 'white', flex: 1 }}>
        <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
        <ScrollView style={{ flex: 1, width: Dimensions.get('window').width }} scrollEnabled={(this.state.isLoading==true)?false:true}
          showsVerticalScrollIndicator={false}>
          <View>
            <Image
              style={{ height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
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
            <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25 }}>Staff</Text>
          </View>


          <View style={{ top: 40, backgroundColor: 'white', margin: 12, marginBottom: 0, shadowOpacity: 0.3, elevation: 2, height: Dimensions.get('window').height }}>
            {(this.state.isLoading == true) ?
              <SkeletonPlaceholder>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                  <SkeletonPlaceholder.Item marginLeft={5}>
                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 35} height={30} borderRadius={4} />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder>

              :
              <View>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Coach', data: this.state.staffData.coach }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Coach</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'BCCI Panel', data: this.state.staffData.scorer.BCCI_Panel }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>BCCI Panel</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'BCA Pannel', data: this.state.staffData.scorer.BCA_Panel }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>BCA Pannel</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Physio', data: this.state.staffData.physio }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Physio</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Trainers', data: this.state.staffData.trainers }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Trainers</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Umpires Grade-A', data: this.state.staffData.Umpires.umpires_grade_A }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Umpires Grade-A</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Umpires Grade-B', data: this.state.staffData.Umpires.umpires_grade_B }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Umpires Grade-B</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Umpires Grade-C', data: this.state.staffData.Umpires.umpires_grade_C }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Umpires Grade-C</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'New Umpires', data: this.state.staffData.Umpires.new_umpires }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>New Umpires</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Video Analysts', data: this.state.staffData.video_analysts }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Video Analysts</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Administrators', data: this.state.staffData.administrators }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Administrators</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Curators', data: this.state.staffData.curators }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Curators</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Office Administration', data: this.state.staffData.office_administration }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Office Administration</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StaffDetail', { name: 'Office Accounts Department', data: this.state.staffData.office_accounts_department }) }}>
                  <View style={styles.viewStyle}>
                    <Text style={styles.text}>Office Accounts Department</Text>
                    <Image
                      style={styles.imageStyle}
                      source={require("../Images/right_black_arrow.png")}
                      resizeMode={'contain'} />
                  </View>
                </TouchableOpacity>

              </View>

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
    top: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#D3D3D3',
    margin: 2,
    padding: 8
  },
  imageStyle: {
    height: 15,
    width: 15,
    top: 2
  }
});

export default Staff;
