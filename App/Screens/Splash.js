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
    View, Image, Dimensions
} from 'react-native';

import Orientation from 'react-native-orientation-locker';

class Splash extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
        }
    }

    componentDidMount() {
        const {navigation}=this.props
        Orientation.lockToPortrait(); 
       
        setTimeout(function () {
            navigation.navigate("Tab")
        }, 2000);
    }

    render() {
        
        return (
            <View style={{ flex: 1 }}>
                <Image
                    style={{ height: Dimensions.get('window').height, width: Dimensions.get('window').width }}
                    source={require('../Images/splash.png')}/>
            </View>
        );
    }
};

const styles = StyleSheet.create({
});

export default Splash;
