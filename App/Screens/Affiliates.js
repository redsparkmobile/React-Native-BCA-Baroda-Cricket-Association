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
    View, Image, Dimensions,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';

import RenderHTML from "react-native-render-html";

class Affiliates extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: ''
        }
    }

    componentDidMount() {
        this.getAffiliatesData()
    }
    //
    getAffiliatesData() {
        //
        this.setState({
            isLoading: true
        })
        var data = new FormData();
        data.append('action', 'get_affiliates');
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
                    // alert(JSON.stringify(responseData.data.result[0].post_title));
                    this.setState({
                        data: responseData.data.result[0],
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
        const html=this.state.data.post_content
        return (
            
                <View style={{ flex:1}}>
                    <SafeAreaView style={{ backgroundColor:'rgb(235,122,39)' }}/>
                    <ScrollView>

                    <View>
                        <Image style={{
                            height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width,
                            position: 'absolute', top: -12
                        }}
                            source={require("../Images/top_orrange_background.png")}
                            />
                    </View>
                    <View style={{ flexDirection: 'row', top: 20, left: 8 }}>
                        <TouchableOpacity onPress={() => { navigation.goBack() }} style={{padding:8}} >
                            <Image
                                style={{ height: 18, width: 18,top:-6 }}
                                source={require("../Images/back_arrow.png")}
                                resizeMode={'contain'} />
                        </TouchableOpacity>
                        <Text style={{ color: 'white', fontWeight: 'bold', top: -3, fontSize: 20, left: 0 }}>Affiliates</Text>
                    </View>
                    <View style={{height:Dimensions.get('window').height-100,top: 80, backgroundColor: 'white', margin: 10, elevation: 2,shadowOpacity:0.3, width: Dimensions.get('window').width - 20, }}>

                        {
                            (this.state.isLoading == true) ?
                                <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 3, left: Dimensions.get('window').width / 2.3 }} size="large" color="orange" />
                                :
                                <RenderHTML contentWidth={Dimensions.get('window').width } source={{ html }} />
                        }
                    </View>
                    </ScrollView>
                </View>
            
        );
    }
};

const styles = StyleSheet.create({
});

export default Affiliates;
