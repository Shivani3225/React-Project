import { StyleSheet, Text, View, Image, Pressable, Alert, ScrollView, useColorScheme } from 'react-native';
import React, { useState } from 'react';


const App = () => {
  
  // System theme (light / dark)
  const systemTheme = useColorScheme();

  // Manual toggle state (null = follow system theme)
  const [manualTheme, setManualTheme] = useState(null);

  // Select active theme (manual > system)
  const activeTheme = manualTheme ? manualTheme : systemTheme;
  const isDarkMode = activeTheme === "dark";

  // Dynamic colors
  const backgroundColor = isDarkMode ? "#000" : "#fff";
  const textColor = isDarkMode ? "#fff" : "#000";

  return (
    
    <ScrollView style={[styles.container, { backgroundColor }]}>

      {/* Theme Toggle Button */}
      <Pressable
  style={[
    styles.toggleButton,
    { backgroundColor: isDarkMode ? "#2196F3" : "#ccc" } // Blue when ON
  ]}
  onPress={() => setManualTheme(isDarkMode ? "light" : "dark")}
>
  <View
    style={[
      styles.toggleCircle,
      { transform: [{ translateX: isDarkMode ? 30 : 0 }] } // Slide animation
    ]}
  />
</Pressable>


      <Text style={[styles.title, { color: textColor }]}>React Native Course</Text>

      <Image
        style={styles.image}
        source={{ uri: 'https://everyday.codes/wp-content/uploads/2019/06/react-native-1024x631-1024x631.png' }}
      />

      <Pressable
        style={styles.button}
        onPress={() => Alert.alert("Button Pressed!", "You clicked the Pressable button")}
      >
        <Text style={styles.buttonText}>Start Learning</Text>
      </Pressable>

      <Text style={[styles.tutorial, { color: textColor }]}>
        Let's start with React Tutorial
      </Text>

      {/* 1 */}
      <View style={[styles.tutorial1, { backgroundColor: isDarkMode ? "#222" : "#e3e1e1" }]}>
        <Image
          style={styles.tutial1image}
          source={require('./ImageFolder/introduction.jpg')}
        />
        <View style={styles.textBox}>
          <Text style={[styles.tutorialtext, { color: textColor }]}>1. Introduction to React Native</Text>
          <Text style={[styles.tutorialdesc, { color: textColor }]}>
            Learn what React Native is, how it works, and why it is used to build cross-platform apps.
          </Text>
        </View>
      </View>
      
      {/* 2 */}
      <View style={[styles.tutorial1, { backgroundColor: isDarkMode ? "#222" : "#e3e1e1" }]}>
        <Image style={styles.tutial1image} source={require('./ImageFolder/component.png')} />
        <View style={styles.textBox}>
          <Text style={[styles.tutorialtext, { color: textColor }]}>2. React Native Components</Text>
          <Text style={[styles.tutorialdesc, { color: textColor }]}>
            Understand core components like View, Text, Image, ScrollView, and how they work.
          </Text>
        </View>
      </View>

      {/* 3 */}
      <View style={[styles.tutorial1, { backgroundColor: isDarkMode ? "#222" : "#e3e1e1" }]}>
        <Image style={styles.tutial1image} source={require('./ImageFolder/stylingreact.png')} />
        <View style={styles.textBox}>
          <Text style={[styles.tutorialtext, { color: textColor }]}>3. Styling in React Native</Text>
          <Text style={[styles.tutorialdesc, { color: textColor }]}>
            Learn how to style your mobile app using StyleSheet, Flexbox, and layout.
          </Text>
        </View>
      </View>

      {/* 4 */}
      <View style={[styles.tutorial1, { backgroundColor: isDarkMode ? "#222" : "#e3e1e1" }]}>
        <Image style={styles.tutial1image} source={require('./ImageFolder/navigationreact.jpg')} />
        <View style={styles.textBox}>
          <Text style={[styles.tutorialtext, { color: textColor }]}>4. Navigation in React Native</Text>
          <Text style={[styles.tutorialdesc, { color: textColor }]}>
            Learn how to navigate using React Navigation (Stack, Tab, Drawer).
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  toggleButton: {
  width: 60,
  height: 30,
  borderRadius: 30,
  padding: 3,
  justifyContent: "center",
  marginBottom: 15,
  alignSelf: "flex-end",
},

toggleCircle: {
  width: 24,
  height: 24,
  borderRadius: 12,
  backgroundColor: "#F1F5F9", // White circle like the image
  position: "absolute",
},

  title: {
    fontSize: 24,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 20,
  },

  image: {
    height: 200,
    width: 300,
    borderRadius: 10,
    alignSelf: "center",
    marginTop: 20,
  },

  button: {
    backgroundColor: "#55c1dcff",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 20,
    alignSelf: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  tutorial: {
    fontSize: 23,
    fontWeight: "400",
    textAlign: "center",
    marginTop: 10,
  },

  tutorial1: {
    flexDirection: "row",
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    marginTop: 20,
    borderRadius: 10,
    padding: 6,
  },

  tutial1image: {
    height: 120,
    width: 120,
    borderRadius: 10,
    marginRight: 12,
    resizeMode: "stretch",
  },

  textBox: {
    flex: 1,
    justifyContent: "center",
  },

  tutorialtext: {
    fontSize: 16,
    fontWeight: "500",
  },

  tutorialdesc: {
    fontSize: 14,
  },
});