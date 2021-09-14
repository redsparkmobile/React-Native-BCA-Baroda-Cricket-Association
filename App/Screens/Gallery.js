8/**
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

import YoutubePlayer from "react-native-youtube-iframe";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

class Gallery extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            videoData: [],
            isLoading: false
        }
    }

    componentDidMount() {
        this.getVideosData()
    }

    getVideosData() {
        //
        this.setState({
            isLoading: true,
        })
        var data = new FormData();
        data.append('action', 'get_videogallery');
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
                        videoData: responseData.data.result,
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
                        <Text style={{ color: 'white', fontWeight: 'bold', top: -2, left: 8, fontSize: 20 }}>Gallery</Text>
                    </View>
                </View>
                <View style={{ top: Dimensions.get('window').height / 10, backgroundColor: 'white', margin: 12, shadowOpacity: 0.3, elevation: 2, width: Dimensions.get("window").width - 23, height: Dimensions.get('window').height, marginBottom: 0 }}>
                    {
                        (this.state.isLoading == true) ?
                            <SkeletonPlaceholder>
                                <SkeletonPlaceholder.Item marginTop={10}>
                                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 50} height={200} left={10} />
                                    <SkeletonPlaceholder.Item marginLeft={10}>
                                        <SkeletonPlaceholder.Item width={200} height={20} marginTop={10} />
                                    </SkeletonPlaceholder.Item>
                                </SkeletonPlaceholder.Item>

                                <SkeletonPlaceholder.Item marginTop={10}>
                                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 50} height={200} left={10} />
                                    <SkeletonPlaceholder.Item marginLeft={10}>
                                        <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 100} height={20} marginTop={10} />
                                    </SkeletonPlaceholder.Item>
                                </SkeletonPlaceholder.Item>

                                <SkeletonPlaceholder.Item marginTop={10}>
                                    <SkeletonPlaceholder.Item width={Dimensions.get('window').width - 50} height={200} left={10} />
                                    <SkeletonPlaceholder.Item marginLeft={10}>
                                        <SkeletonPlaceholder.Item width={200} height={20} marginTop={10} />
                                    </SkeletonPlaceholder.Item>
                                </SkeletonPlaceholder.Item>
                            </SkeletonPlaceholder>
                            :
                            <FlatList
                                data={this.state.videoData}
                                keyExtractor={(item) => item.id}
                                style={{marginBottom:70}}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item }) => (
                                    <View style={{ margin: 15}}>
                                        <YoutubePlayer
                                            height={200}
                                            width={Dimensions.get('window').width - 50}
                                            play={this.state.playing}
                                            videoId={item.video_url_id}
                                            playbackRate={1}
                                        />
                                        <Text style={{ bottom: 15 }}>{item.post_title}</Text>
                                    </View>
                                )}
                            />
                    }
                </View>
            </View>
        );
    }
};

const styles = StyleSheet.create({
});

export default Gallery;
