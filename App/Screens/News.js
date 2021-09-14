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
 
 import FastImage from 'react-native-fast-image';
 import SkeletonPlaceholder from "react-native-skeleton-placeholder";
 
 class News extends React.Component {
   constructor(props) {
     super(props)
     this.onEndReachedCalledDuringMomentum = true;
     this.state = {
 
 
       newsData: [],
       isLoading: false
     }
   }
   //
   componentDidMount() {
     this.getNewsData();
   }
   getNewsData() {
     //
     this.setState({
       isLoading: true
     })
     var data = new FormData();
     data.append('action', 'get_news');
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
             newsData: responseData.data.result,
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
   onEndReached = ({ distanceFromEnd }) => {
     if (!this.onEndReachedCalledDuringMomentum) {
       this.getNewsData()
       this.onEndReachedCalledDuringMomentum = true;
     }
   }
 
   render() {
     const { navigation } = this.props;
     return (
 
       <View style={{ backgroundColor: 'white', flex: 1 }}>
         <SafeAreaView style={{ backgroundColor: 'rgb(235,122,39)' }} />
         <ScrollView scrollEnabled={(this.state.isLoading==true)?false:true}>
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
               <Text style={{ color: 'white', fontWeight: 'bold', top: -7, fontSize: 25 }}>News</Text>
             </View>
           </View>
           {/* {
             (this.state.isLoading == true) ?
 
               // <ActivityIndicator style={{ position: 'absolute', top: Dimensions.get('window').height / 2, left: Dimensions.get('window').width / 2 - 10 }} size="large" color="orange" />
               : null
           } */}
 
           <View style={{ top: 25, backgroundColor: 'white', margin: 12, marginBottom: 70, elevation: 2, shadowOpacity: 0.3 }}>
 
             {(this.state.isLoading == true) ?
                   <SkeletonPlaceholder>
                     <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                       <SkeletonPlaceholder.Item width={110} height={100} left={10} />
                       <SkeletonPlaceholder.Item marginLeft={20}>
                         <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4} />
                         <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4} />
                       </SkeletonPlaceholder.Item>
                     </SkeletonPlaceholder.Item>
                     <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                       <SkeletonPlaceholder.Item width={110} height={100} left={10} />
                       <SkeletonPlaceholder.Item marginLeft={20}>
                         <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4} />
                         <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4} />
                       </SkeletonPlaceholder.Item>
                     </SkeletonPlaceholder.Item>
                     <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                       <SkeletonPlaceholder.Item width={110} height={100} left={10} />
                       <SkeletonPlaceholder.Item marginLeft={20}>
                         <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4} />
                         <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4} />
                       </SkeletonPlaceholder.Item>
                     </SkeletonPlaceholder.Item>
                     <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                       <SkeletonPlaceholder.Item width={110} height={100} left={10} />
                       <SkeletonPlaceholder.Item marginLeft={20}>
                         <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4} />
                         <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4} />
                       </SkeletonPlaceholder.Item>
                     </SkeletonPlaceholder.Item>
                     <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                       <SkeletonPlaceholder.Item width={110} height={100} left={10} />
                       <SkeletonPlaceholder.Item marginLeft={20}>
                         <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4} />
                         <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4} />
                       </SkeletonPlaceholder.Item>
                     </SkeletonPlaceholder.Item>
                     <SkeletonPlaceholder.Item flexDirection="row" marginTop={10}>
                       <SkeletonPlaceholder.Item width={110} height={100} left={10} />
                       <SkeletonPlaceholder.Item marginLeft={20}>
                         <SkeletonPlaceholder.Item width={200} height={20} borderRadius={4} />
                         <SkeletonPlaceholder.Item marginTop={10} width={120} height={20} borderRadius={4} />
                       </SkeletonPlaceholder.Item>
                     </SkeletonPlaceholder.Item>
                   </SkeletonPlaceholder>
                   
               :
               <FlatList
                 data={this.state.newsData}
                 showsVerticalScrollIndicator={false}
                 keyExtractor={(item) => item.id}
                 renderItem={({ item, index }) => (
 
                   <TouchableOpacity onPress={() => { navigation.navigate('NewsDetail', { data: item }) }}>
                     <View style={{ padding: 3, flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 12, flex: 1 }}>
 
                       <View style={{ height: 100, flex: 0.4 }}>
                         {(item.post_image != false) ?
                           <FastImage
                             style={{ top: 5, height: 100, width: Dimensions.get("window").width / 3, left: 5, borderWidth: 1, borderColor: 'grey' }}
                             source={{ uri: item.post_image }}
                             resizeMode={FastImage.resizeMode.cover}
                           />
                           :
                           <Image
                             style={{ top: 5, height: 100, width: Dimensions.get("window").width / 3, left: 5, borderWidth: 1, borderColor: 'grey' }}
                             source={require('../Images/default_image.png')}
                             resizeMode={'contain'} />
                         }
                       </View>
                       <View style={{ flex: 0.6, padding: 0, left: 10, top: 3, right: 20 }}>
                         <Text style={{ textAlign: 'left', top: 3, fontSize: 15, color: 'white', color: 'grey', right: 10 }}>{item.post_title}</Text>
                         <Text style={{ textAlign: 'left', fontSize: 13, color: 'white', color: 'orange', right: 10, top: 10 }}>{item.post_date}</Text>
                       </View>
                     </View>
                   </TouchableOpacity>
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
 
 export default News;
 