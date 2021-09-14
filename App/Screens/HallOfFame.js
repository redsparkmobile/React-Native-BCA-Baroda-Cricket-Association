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
    TouchableOpacity
} from 'react-native';

class HallOfFame extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            data: this.props.route.params.data
        }
    }

    componentDidMount() {
    }

    render() {
        const { navigation } = this.props
        return (
            
                <View style={{ backgroundColor: 'white',flex:1 }}>
                    <SafeAreaView style={{ flex: 1 ,backgroundColor:'rgb(235,122,39)'}}/>
                    <ScrollView>
                    <View>
                        <Image
                            style={{ height: Dimensions.get('window').height / 4, width: Dimensions.get("window").width, position: 'absolute', top: -12 }}
                            source={require("../Images/top_orrange_background.png")}
                        />
                    </View>
                    <View style={{ flexDirection: 'row', position: 'absolute', margin: 10, justifyContent: 'space-between', width: Dimensions.get('window').width - 30 }}>
                        <View style={{ flexDirection: 'row' }}>

                            <View style={{ flexDirection: 'row', top: 15, left: 0 }}>
                                <TouchableOpacity onPress={() => { navigation.goBack() }} style={{padding:8}}>
                                    <Image
                                        style={{ height: 18, width: 18,top:-6 }}
                                        source={require("../Images/back_arrow.png")}
                                        resizeMode={'contain'} />
                                </TouchableOpacity>
                                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18, left: 5 }}>Hall Of Fame</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{ margin: 10, top: 80, backgroundColor: 'white',shadowOpacity:0.3, elevation: 2 }}>
                        <FlatList
                            data={this.state.data}
                            style={{ backgroundColor: 'white', marginBottom: 150, }}
                            keyExtractor={(item) => item.id}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item }) => (
                                <TouchableOpacity onPress={() => { navigation.navigate('HallOfFameDetail', { data: item }) }}>
                                    <View style={{ padding: 8, flexDirection: 'row', flex: 1, width: Dimensions.get('window').width - 10 }}>
                                        <Image
                                            style={{ height: 100, width: 120, borderColor: 'grey', borderWidth: 1 }}
                                            source={{ uri: (item.post_image)?item.post_image:null }} />
                                        <View style={{ padding: 0, left: 10 }}>
                                            <Text style={[styles.hallofFameTagTestyStyle]}>{item.post_title}</Text>
                                            {(item.Career_years != '') ?
                                                <Text style={styles.textTagStyle}>
                                                    <Text style={styles.hallofFameTagTestyStyle}>Career Years: </Text>
                                                    <Text style={styles.hallOfFameTextStyle}>{item.Career_years}</Text>
                                                </Text>
                                                : null
                                            }

                                            {(item.Domestic_matches != '') ?
                                                <Text style={styles.textTagStyle}>
                                                    <Text style={styles.hallofFameTagTestyStyle}>Domestic Matches: </Text>
                                                    <Text style={styles.hallOfFameTextStyle}>{item.Domestic_matches}</Text>
                                                </Text>
                                                : null
                                            }

                                            {(item.International_matches != '') ?
                                                <Text style={styles.textTagStyle}>
                                                    <Text style={styles.hallofFameTagTestyStyle}>International Matches: </Text>
                                                    <Text style={styles.hallOfFameTextStyle}>{item.International_matches}</Text>
                                                </Text>
                                                : null
                                            }

                                            
                                        </View>
                                    </View>
                                    <View style={{backgroundColor:'black',height:0.5,marginHorizontal:8}}></View>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                    </ScrollView>
                    <SafeAreaView style={{}}></SafeAreaView>
                </View>
        );
    }
};

const styles = StyleSheet.create({
    hallOfFameTextStyle: {
        left:15,
        fontSize: 12,
        color: 'grey',
        textTransform:'uppercase'
    },
    hallofFameTagTestyStyle: {
        textAlign: 'left',
        fontSize: 13,
        color: 'grey',
        fontWeight: 'bold'
    },
    textTagStyle:{
        top:2
    }
});

export default HallOfFame;
