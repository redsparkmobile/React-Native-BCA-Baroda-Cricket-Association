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

import FastImage from 'react-native-fast-image'

class CommitteeDetail extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: (this.props.route.params != undefined) ? this.props.route.params.data.commite_member : null,
            name: this.props.route.params.data.commitee_type
        }
    }
    //
    componentDidMount() {
    }

    render() {
        const { navigation } = this.props;
        return (
                <View style={{ backgroundColor: 'white' ,flex:1}}>
                <SafeAreaView style={{backgroundColor:'rgb(235,122,39)'}}/>
                <ScrollView style={{}}>
                    <View>
                        <Image
                            style={{ height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
                            source={require("../Images/top_orrange_background.png")}
                        />

                        <View style={{ flexDirection: 'row', top: 20, left: 8 }}>
                            <TouchableOpacity onPress={() => { navigation.goBack() }} style={{ padding: 8 }}>
                                <Image
                                    style={{ height: 18, width: 18, top: -6 }}
                                    source={require("../Images/back_arrow.png")}
                                    resizeMode={'contain'} />
                            </TouchableOpacity>
                            <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25, width: '80%' }}>{this.state.name}</Text>
                        </View>
                    </View>
                    {
                        (this.state.isLoading == true) ?
                            <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 2, left: Dimensions.get('window').width / 2 - 10 }} size="large" color="orange" />
                            : null
                    }

                    {(this.state.data != null) ?
                    <View style={{ top: 40, backgroundColor: 'white', margin: 12, marginBottom: 85, elevation: 2,shadowOpacity:0.3 }}>
                        <FlatList
                            data={this.state.data}
                            
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item, index }) => (
                                <View style={styles.viewStyle}>
                                    <Image
                                        style={styles.imageStyle}
                                        source={require("../Images/round_selected.png")}
                                        resizeMode={'contain'} />
                                    <Text style={styles.text}>{item.post_title}</Text>
                                </View>
                            )}
                        /> 
                        </View>:
                        <Text style={{ top: Dimensions.get('window').height / 2, left: Dimensions.get('window').width / 2.6, color: 'grey', fontSize: 16 }}>No Data Found</Text>
                    }
                    </ScrollView>
                </View>
        );
    }
};

const styles = StyleSheet.create({

    text: {
        fontSize: 16,
        left: 10
    },
    viewStyle: {
        flexDirection: 'row',
        backgroundColor: '#D3D3D3',
        margin: 3,
        padding: 8,
        top:3,
    },
    imageStyle: {
        height: 18,
        width: 18,
        top: 0,
        left: 5
    }
});

export default CommitteeDetail;
