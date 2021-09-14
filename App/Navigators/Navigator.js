

import { Image, StyleSheet ,View} from "react-native";
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import Home from "../Screens/Home";
import Splash from '../Screens/Splash';
import News from '../Screens/News';
import NewsDetail from '../Screens/NewsDetail';
import Tournaments from '../Screens/Tournaments';
import Menu from '../Screens/Menu';
import History from '../Screens/History';
import Squards from '../Screens/Squards';
import OfficeBearers from "../Screens/OfficeBearers";
import HallOfFame from "../Screens/HallOfFame";
import Gallery from '../Screens/Gallery';
import Committee from "../Screens/Committee";
import Affiliates from "../Screens/Affiliates";
import Staff from "../Screens/Staff";
import Moa from "../Screens/Moa";
import Districts from "../Screens/Districts";
import HallOfFameDetail from "../Screens/HallOfFameDetail";
import StaffDetail from "../Screens/StaffDetail";
import CommitteeDetail from "../Screens/CommitteeDetail";
import SquardsDetail from "../Screens/SquardsDetail";

import { NavigationContainer } from "@react-navigation/native";

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()

function Router() {
    return (
        <NavigationContainer initialRouteName={Splash}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Splash" component={Splash} />
                <Stack.Screen name="Tab" component={MyTabs} />
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="News" component={News} />
                <Stack.Screen name="NewsDetail" component={NewsDetail} />
                <Stack.Screen name="Tournaments" component={Tournaments} />
                <Stack.Screen name="Menu" component={Menu} />
                <Stack.Screen name="History" component={History} />
                <Stack.Screen name="Squards" component={Squards} />
                <Stack.Screen name="OfficeBearers" component={OfficeBearers} />
                <Stack.Screen name="HallOfFame" component={HallOfFame} />
                <Stack.Screen name="Gallery" component={Gallery} />
                <Stack.Screen name="Committee" component={Committee} />
                <Stack.Screen name="Affiliates" component={Affiliates} />
                <Stack.Screen name="Staff" component={Staff} />
                <Stack.Screen name="Moa" component={Moa} />
                <Stack.Screen name="Districts" component={Districts} />
                <Stack.Screen name="HallOfFameDetail" component={HallOfFameDetail} />
                <Stack.Screen name="StaffDetail" component={StaffDetail} />
                <Stack.Screen name="CommitteeDetail" component={CommitteeDetail} />
                <Stack.Screen name="SquardsDetail" component={SquardsDetail} />
            </Stack.Navigator>
        </NavigationContainer>
    );

    function MyTabs() {
        return (
            <Tab.Navigator screenOptions={{ headerShown: false }} initialRouteName={Splash}
                tabBarOptions={{
                    activeTintColor: 'orange',
                }} >
                <Tab.Screen name="Home" component={Home}
                    options={{
                        tabBarLabel: "Home",
                        tabBarLabelStyle:{fontSize:12},
                        tabBarIcon: ({ focused }) => (
                            <Image
                                source={
                                    focused
                                        ? require("../Images/home_selected.png")
                                        : require("../Images/home.png")
                                }
                                style={styles.imageStyle}
                            />
                        ),
                    }}
                />
                <Tab.Screen name="Tournaments" component={Tournaments}
                    options={{
                        tabBarLabel: "Tournaments",
                        tabBarLabelStyle:{fontSize:12},
                        tabBarIcon: ({ focused }) => (
                            <Image
                                source={
                                    focused
                                        ? require("../Images/calendar_selected.png")
                                        : require("../Images/calendar.png")
                                }
                                style={styles.imageStyle}
                            />
                        ),
                    }} />
                <Tab.Screen name="News" component={News}
                    options={{
                        tabBarLabel: "News",
                        tabBarLabelStyle:{fontSize:12},
                        tabBarIcon: ({ focused }) => (
                            <Image
                                source={
                                    focused
                                        ? require("../Images/news_selected.png")
                                        : require("../Images/news.png")
                                }
                                style={styles.imageStyle}
                            />
                        ),
                    }} />
                <Tab.Screen name="Menu" component={Menu}
                    options={{
                        tabBarLabel: "Menu",
                        tabBarLabelStyle:{fontSize:12},
                        tabBarIcon: ({ focused }) => (
                            <Image
                                source={
                                    focused
                                        ? require("../Images/menu_selected.png")
                                        : require("../Images/menu.png")
                                }
                                style={styles.imageStyle}
                            />
                        ),
                    }} />
            </Tab.Navigator>
        );
    }
}

const styles = StyleSheet.create({

    imageStyle: {
        width: 25,
        height: 25,
    },
    textStyle:{
        fontSize:12,
    }
});
export default Router;