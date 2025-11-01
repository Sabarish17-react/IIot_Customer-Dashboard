import { Text, View, StyleSheet, Image } from "@react-pdf/renderer";
import SchwingLogo from "../../Images/Schwing_Stetter_Logo.png";

const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: 50,
    fontStyle: "bold",
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 40,
    height: 25,
    marginLeft: 50,
  },
  title: {
    marginLeft: 120,
    fontSize: 15,
    fontFamily: "Helvetica-Bold",
  },
});

const PageHeader = () => {
  return (
    <View style={styles.header} fixed>
      <Image src={SchwingLogo} style={styles.logo} />
      <Text style={styles.title}>SCHWING Stetter (India) Pvt. ltd.</Text>
    </View>
  );
};

export default PageHeader;
