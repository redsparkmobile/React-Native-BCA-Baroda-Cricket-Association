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

import SkeletonPlaceholder from "react-native-skeleton-placeholder";

class OfficeBearers extends React.Component {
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
        data.append('action', 'get_office_bearers');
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
                <SafeAreaView style={{ flex: 1, backgroundColor: 'rgb(235,122,39)' }} />
                <ScrollView scrollEnabled={(this.state.isLoading==true)?false:true}>
                    <View>
                        <Image
                            style={{ height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
                            source={require("../Images/top_orrange_background.png")}
                        />
                    </View>
                    <View style={{ flexDirection: 'row', position: 'absolute', margin: 15, justifyContent: 'space-between', width: Dimensions.get('window').width - 30 }}>
                        <View style={{ flexDirection: 'row', top: 10 }}>
                            <TouchableOpacity onPress={() => { navigation.goBack() }} style={{ padding: 8 }}>
                                <Image
                                    style={{ height: 18, width: 18, top: -6 }}
                                    source={require("../Images/back_arrow.png")}
                                    resizeMode={'contain'} />
                            </TouchableOpacity>
                            <Text style={{ color: 'white', fontWeight: 'bold', top: -2, left: 8, fontSize: 20 }}>Office Bearers</Text>
                        </View>
                    </View>

                    <View style={{ top: Dimensions.get('window').height / 10, backgroundColor: 'white', margin: 12, shadowOpacity: 0.3, elevation: 2, width: Dimensions.get("window").width - 23, height: Dimensions.get('window').height, marginBottom: 0 }}>
                        {
                            (this.state.isLoading == true) ?
                                <View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.3}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={140} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?160:135} height={15} marginRight={20}/>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:100} height={15} marginLeft={15}/>
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2.1} height={140} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?160:135} height={15} marginRight={20}/>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:100} height={15} marginLeft={15}/>
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.3}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={140} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?160:135} height={15} marginRight={20}/>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:100} height={15} marginLeft={15}/>
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={10}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2.3} height={140} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?160:135} height={15} marginRight={20}/>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:100} height={15} marginLeft={15}/>
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{width:Dimensions.get("window").width / 2.3}}>
                                            <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={0}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2} height={140} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?160:135} height={15} marginRight={20}/>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:100} height={15} marginLeft={15}/>
                                                    </SkeletonPlaceholder.Item>
                                                </SkeletonPlaceholder.Item>
                                            </SkeletonPlaceholder>
                                        </View>
                                        <View>
                                        <SkeletonPlaceholder>
                                                <SkeletonPlaceholder.Item marginTop={10} marginLeft={10}>
                                                    <SkeletonPlaceholder.Item width={Dimensions.get("window").width / 2.3} height={140} left={10} />
                                                    <SkeletonPlaceholder.Item marginLeft={20}>
                                                    <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?160:135} height={15} marginRight={20}/>
                                                        <SkeletonPlaceholder.Item marginTop={10} width={(Platform.OS=='ios')?120:100} height={15} marginLeft={15}/>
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
                                        // <TouchableOpacity onPress={() => { }}>
                                        <View style={{ padding: 8 }}>
                                            <Image
                                                style={{ height: 140, width: Dimensions.get("window").width / 2 - 27 }}
                                                source={{ uri: item.post_image }}
                                                resizeMode={'cover'}
                                            />
                                            <Text style={{ textAlign: 'center', fontSize: 14, top: 3, fontWeight: 'bold', color: 'white', color: 'grey' }}>{item.post_title}</Text>
                                            <Text style={{ textAlign: 'center', fontSize: 12, color: 'white', color: 'grey', top: 5 }}>{item.official_type}</Text>
                                        </View>
                                        // </TouchableOpacity>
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

export default OfficeBearers;
