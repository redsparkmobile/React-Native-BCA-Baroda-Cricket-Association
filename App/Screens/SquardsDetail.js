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

class SquardsDetail extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: (this.props.route.params != undefined) ? this.props.route.params.data.squad_members.record : null,
            name: this.props.route.params.data.squad_name
        }
    }
    //
    componentDidMount() {
    }

    render() {
        const { navigation } = this.props;
        return (
            
                <View style={{ backgroundColor: 'white' ,flex: 1}}>
                    <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }}/>
                    <ScrollView style={{flex:1}}>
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
                            <Text style={{ color: 'white', fontWeight: 'bold', top: -5, fontSize: 25, width: '80%' }}>{this.state.name}</Text>
                        </View>
                    </View>

                    {(this.state.data !='') ?
                    <View style={{ top: Dimensions.get('window').height / 12, backgroundColor: 'white', margin: 12, marginBottom: 120, shadowOpacity:0.3,elevation: 2 }}>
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
                                    <Text style={styles.text}>{item}</Text>
                                </View>
                            )}
                        />
                        </View>
                        : <Text style={{top:Dimensions.get('window').height/2,left:Dimensions.get('window').width/2.6,color:'grey',fontSize:16}}>No Data Found</Text>
                    }
                    </ScrollView>
                    <SafeAreaView></SafeAreaView>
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
        top:3,
        flexDirection: 'row',
        backgroundColor: '#D3D3D3',
        margin: 3,
        padding: 8
    },
    imageStyle: {
        height: 15,
        width: 15,
        top: 3,
        left: 5
    }
});

export default SquardsDetail;
