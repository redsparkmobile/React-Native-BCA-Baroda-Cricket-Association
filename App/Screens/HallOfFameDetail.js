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
    TouchableOpacity
} from 'react-native';

class HallOfFameDetail extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: this.props.route.params.data
        }
    }

    render() {
        const { navigation } = this.props;
        return (
            
                <View style={{ backgroundColor: 'white',flex: 1 }}>
                    <SafeAreaView style={{ backgroundColor:'rgb(235,122,39)' }}/>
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
                            <TouchableOpacity onPress={() => { navigation.goBack() }}>
                                <Image
                                    style={{ height: 18, width: 18 }}
                                    source={require("../Images/back_arrow.png")}
                                    resizeMode={'contain'} />
                            </TouchableOpacity>
                            <Text style={{ color: 'white', fontWeight: 'bold', top: -5, fontSize: 20, left: 10 }}>{this.state.data.post_title}</Text>
                        </View>
                        <View style={{ margin: 10, top: 80 }}>
                            <Image
                                style={{ height: 200, width: Dimensions.get('window').width - 20, borderWidth: 1, borderColor: 'grey' }}
                                source={{ uri:(this.state.data.post_image!=false)?this.state.data.post_image:null}}
                                resizeMode={'cover'} />

                            <View style={styles.viewStyle}>
                                <Text style={styles.tagTextSyle}>Name:</Text>
                                <Text style={styles.textStyle}>{this.state.data.post_title}</Text>
                            </View>

                            <View style={{ flexDirection: 'row',width:Dimensions.get('window').width }}>
                                <View>
                                    {(this.state.data.Career_years != '') ?
                                        <View style={styles.viewStyle}>
                                            <Text style={styles.tagTextSyle}>Career Years:</Text>
                                            <Text style={styles.textStyle}>{this.state.data.Career_years}</Text>
                                        </View> : null}
                                    {(this.state.data.Domestic_matches != '') ? <View style={styles.viewStyle}>
                                        <Text style={styles.tagTextSyle}>Domestic Matches:</Text>
                                        <Text style={styles.textStyle}>{this.state.data.Domestic_matches}</Text>
                                    </View> : null}

                                </View>
                                <View style={{left:Dimensions.get('window').width/2-130}}>
                                    {(this.state.data.International_matches != '') ?
                                        <View style={styles.viewStyle}>
                                            <Text style={styles.tagTextSyle}>International Matches:</Text>
                                            <Text style={styles.textStyle}>{this.state.data.International_matches}</Text>
                                        </View>
                                        : null
                                    }
                                    {(this.state.data.Bowling_Type != '') ?
                                        <View style={styles.viewStyle}>
                                            <Text style={{color:'white'}}>Bowling Type:</Text>
                                            <Text style={styles.textStyle}>{this.state.data.Bowling_Type}</Text>
                                        </View>
                                        : null}
                                </View>
                            </View>

                            <View style={styles.viewStyle}>
                                <Text style={{color:'white'}}>Intro:</Text>
                                <Text style={{ color: 'grey', fontSize: 14, paddingBottom: 80 }}>{this.state.data.post_content}</Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>
        );
    }
};

const styles = StyleSheet.create({
    viewStyle: {
        top: 20,
        padding: 5
    },
    textStyle: {
        color: 'grey',
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'uppercase'
    },
    tagTextSyle: {
        color: 'grey'
    }

});

export default HallOfFameDetail;
