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
    View, Image, Dimensions,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';

import WebView from 'react-native-webview';


class Moa extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isLoading: false,
            data: ''
        }
    }

    componentDidMount() {
        this.getMOAData();
    }
    //
    getMOAData() {
        //
        this.setState({
            isLoading: true
        })
        var data = new FormData();
        data.append('action', 'get_moa');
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
                        data: responseData.data.result.BCA_Memorandum_of_Assoc_and_Rules_and_Regulation.MOA.post_content,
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
        const { navigation } = this.props
        return (
            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
                <ScrollView style={{}}>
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
                        <Text style={{ color: 'white', fontWeight: 'bold', top: -5, fontSize: 20, left: 10 }}>MOA</Text>
                    </View>
                    <View style={{ height:Dimensions.get('window').height, backgroundColor: 'white', shadowOpacity:0.3,elevation: 2, top: 30, margin: 10, padding: 5 }}>

                        {
                            (this.state.isLoading == true) ?
                                <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 3, left: Dimensions.get('window').width / 2.3 }} size="large" color="orange" />
                                :
                                <WebView style={{ bottom: 20 }}
                                    startInLoadingState={true}
                                    source={{ uri: `https://drive.google.com/viewerng/viewer?embedded=true&url=${this.state.data}` }} />
                        }
                    </View>
                </ScrollView>
                <SafeAreaView></SafeAreaView>
            </View>
        );
    }
};

const styles = StyleSheet.create({
    pdf: {
        flex: 1,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    }

});

export default Moa;

