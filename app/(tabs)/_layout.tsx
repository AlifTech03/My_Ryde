import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

const TabsLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused, size, color }) => (
            <MaterialIcons
              name="home"
              color={focused? "purple" : "gray"}
              size={focused ? size + 5 : size - 3}
            />
          ),
          tabBarLabel: "Home",
          tabBarLabelStyle: {
            fontWeight: 500
          }
        }}
      />
      <Tabs.Screen name="explore" />
    </Tabs>
  );
};

export default TabsLayout;

const styles = StyleSheet.create({});
