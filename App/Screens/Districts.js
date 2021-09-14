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
    ActivityIndicator,
    Platform
} from 'react-native';

import FastImage from 'react-native-fast-image';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";


class District extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: [],
            isLoading: false
        }
    }

    componentDidMount() {
        this.getOfficeData()
    }

    getOfficeData() {
        //
        this.setState({
            isLoading: true
        })
        var data = new FormData();
        data.append('action', 'get_district');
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
                    // alert(JSON.stringify(responseData.data.result.district_type));
                    this.setState({
                        data: responseData.data.result.district_type,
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

            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <ScrollView scrollEnabled={(this.state.isLoading==true)?false:true}>
                    <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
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
                        <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25 }}>District</Text>
                    </View>

                    <View style={{
                        flexDirection: 'row', top: 50, justifyContent: 'space-between', width: Dimensions.get
                            ('window').width / 2 + 100, alignSelf: 'center', padding: 5
                    }}>
                    </View>

                    <View style={{ top: Dimensions.get('window').height / 12, backgroundColor: 'white', margin: 12, marginBottom: 135, shadowOpacity: 0.3, elevation: 2, }}>
                        {
                            (this.state.isLoading == true)?
                            <View >
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.1}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:110} height={20} left={(Platform.OS=='ios')?20:8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10}>
                                                    <SkeletonPlaceholder.Item width={(Platform.OS=='ios')?Dimensions.get("window").width/2.2:Dimensions.get("window").width/2.3} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={110} height={20} left={8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.1}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:110} height={20} left={(Platform.OS=='ios')?20:8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10}>
                                                    <SkeletonPlaceholder.Item width={(Platform.OS=='ios')?Dimensions.get("window").width/2.2:Dimensions.get("window").width/2.3} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={110} height={20} left={8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.1}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:110} height={20} left={(Platform.OS=='ios')?20:8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10}>
                                                    <SkeletonPlaceholder.Item width={(Platform.OS=='ios')?Dimensions.get("window").width/2.2:Dimensions.get("window").width/2.3} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={110} height={20} left={8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.1}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:110} height={20} left={(Platform.OS=='ios')?20:8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10}>
                                                    <SkeletonPlaceholder.Item width={(Platform.OS=='ios')?Dimensions.get("window").width/2.2:Dimensions.get("window").width/2.3} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={110} height={20} left={8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.1}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:110} height={20} left={(Platform.OS=='ios')?20:8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10}>
                                                    <SkeletonPlaceholder.Item width={(Platform.OS=='ios')?Dimensions.get("window").width/2.2:Dimensions.get("window").width/2.3} height={100} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={110} height={20} left={8} />
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                </View>
                            :
                        
                        <FlatList
                            data={this.state.data}
                            showsVerticalScrollIndicator={false}
                            numColumns={2}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item, index }) => (
                                <View style={{ top: 8, marginBottom: 20, left: 10, padding: 3 }}>

                                    {/* <FastImage
                                                style={{ height: 100, width: Dimensions.get("window").width / 2.3, borderColor: 'grey', borderWidth: 1 }}
                                                source={{ uri: item.image_path }}
                                            /> */}

                                    <Image
                                        style={{ height: 100, width: Dimensions.get("window").width / 2.3, borderColor: 'grey', borderWidth: 1 }}
                                        source={{ uri: item.image_path }}
                                        resizeMode={'contain'} />
                                    <Text style={{ textAlign: 'center', fontSize: 13, top: 10, fontWeight: 'bold', color: 'white', color: 'grey' }}>{item.image_title}</Text>
                                </View>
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
});

export default District;
