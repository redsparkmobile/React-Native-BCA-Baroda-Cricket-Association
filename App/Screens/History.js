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
    Dimensions,
    FlatList,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';

import HTML from "react-native-render-html";

class History extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: '',
            isLoading: false
        }
    }

    componentDidMount() {
        this.getHistoryData()
    }

    getHistoryData() {
        //
        this.setState({
            isLoading: true
        })
        var data = new FormData();
        data.append('action', 'get_history');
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
                    // alert(JSON.stringify(responseData.data.result[0].history_content));
                    this.setState({
                        data: responseData.data.result,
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
        // const html = this.state.data.history_content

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
              <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25 }}>History</Text>
            </View>
  
            <View style={{
              flexDirection: 'row', top: 50, justifyContent: 'space-between', width: Dimensions.get
                ('window').width / 2 + 100, alignSelf: 'center', padding: 5
            }}>
              
            </View>
            {
              (this.state.isLoading == true) ?
              <View style={{height:500,backgroundColor:'white',top:300}}>
                <ActivityIndicator style={{ position: 'absolute', top:0, left: Dimensions.get('window').width / 2 - 10 }} size="large" color="orange" />
                </View>
                : <View style={{top: Dimensions.get('window').height / 12, backgroundColor: 'white', margin: 12, marginBottom: 135,shadowOpacity:0.3, elevation: 2, }}>
                <FlatList
                      data={this.state.data}
                      showsVerticalScrollIndicator={false}
                      keyExtractor={(item) => item.id}
                      style={{ backgroundColor: 'white', marginBottom: 80 }}
                      renderItem={({ item, index }) => (
  
                          <View style={{ top: 5 ,padding:5}}>
                              <TouchableOpacity onPress={() => { }}>
                                  <Image
                                      style={{ height: 250, width: "100%" }}
                                      source={{ uri: item.history_image }}
                                      resizeMode='contain'/>
                              </TouchableOpacity>
                              <HTML
                                  source={{ html:item.history_content }}
                                  tagsStyles={{
                                      span: { fontSize: 14},
                                      p: {fontSize: 14},
                                  }}
                                  baseFontStyle={{ fontSize: 14,padding:10 }}
                              />
                          </View>
                      )}
                  />
                  </View>
            }
  
             
            </ScrollView>
          </View>
        );
    }
};

const styles = StyleSheet.create({
});

export default History;
