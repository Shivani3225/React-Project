import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, } from 'react-native'
import { useState } from 'react';
import CheckBox from "@react-native-community/checkbox";

const Screen1 = () => {

  const [breakfastChecked, setBreakfastChecked] = useState(false);
  const [lunchChecked, setLunchChecked] = useState(false);
  const [dinnerChecked, setDinnerChecked] = useState(false);

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <Image
          style={styles.backicon}
          source={require('./assets/backicon.png')}
        />
        <Text style={styles.title}>Vinsta plus</Text>
      </View>

      {/* CARD 1 */}
      <View style={styles.card}>
        <View style={styles.cardLeft}>
          <View style={styles.iconWrapper}>
            <Image
              source={require('./assets/breakfast.png')}
              style={styles.cardIcon}
            />
          </View>

          <Text style={styles.cardText}>Break - Fast</Text>
        </View>

        <View style={styles.redicon}>
          <CheckBox
            value={breakfastChecked}
            onValueChange={setBreakfastChecked}
            tintColors={{ true: "#d23115ff", false: "#d23115ff" }}
          />
        </View>
      </View>

      {/* CARD 2 */}
      <View style={styles.card}>
        <View style={styles.cardLeft}>
          <View style={styles.iconWrapper}>
            <Image
              source={require('./assets/lunch.png')}
              style={styles.cardIcon}
            />
          </View>

          <Text style={styles.cardText}>Lunch</Text>
        </View>

        <View style={styles.redicon}>
          <CheckBox
            value={lunchChecked}
            onValueChange={setLunchChecked}
            tintColors={{ true: "#d23115ff", false: "#d23115ff" }}
          />
        </View>
      </View>

      {/* CARD 3 */}
      <View style={styles.card}>
        <View style={styles.cardLeft}>
          <View style={styles.iconWrapper}>
            <Image
              source={require('./assets/dinner.png')}
              style={styles.cardIcon}
            />
          </View>

          <Text style={styles.cardText}>Dinner</Text>
        </View>

        <View style={styles.redicon}>
          <CheckBox
            value={dinnerChecked}
            onValueChange={setDinnerChecked}
            tintColors={{ true: "#d23115ff", false: "#d23115ff" }}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.butntext}>Next</Text>
      </TouchableOpacity>

    </ScrollView>
  )
}

export default Screen1;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,

  },

  title: {
    fontSize: 22,
    fontWeight: "500",
    color: "#000",
  },

  iconcontainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "black",
    marginBottom: 10,
  },

  righticon: {
    height: 21,
    width: 22,
    marginRight: 15,
  },

  /* CARD */
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },

  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconWrapper: {
    width: 70,
    height: 70,
    borderRadius: 15,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },

  cardIcon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },

  cardText: {
    fontSize: 17,
    color: "#000",
    fontWeight: "500",
  },

  checkIcon: {
    width: 28,
    height: 28,
  },
  redicon: {
    
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  backicon: {
    width: 30,
    height: 30,
    marginRight: 90,
  },
  button: {
    width: "100%",
    height: 43,
    backgroundColor: "#F18A22",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 40,

  },

  butntext: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
  },

})
