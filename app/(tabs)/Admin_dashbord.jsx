import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import {
  LineChart,
  BarChart,
  PieChart,
} from "react-native-chart-kit";
import Theame from "../../hooks/theame"
const screenWidth = Dimensions.get("window").width;

export default function KatsinaBiodiversityDashboard() {
  const {theame,colorsh}=Theame()
  // User Growth Data
  const userGrowth = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May","april"],
    datasets: [
      { data: [200, 400, 650, 800, 1200,500], strokeWidth: 2 },
    ],
  };

  // Revenue Data
  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May","april"],
    datasets: [
      { data: [200000, 350000, 500000, 420000, 600000,300000] },
    ],
  };

  // Biodiversity Pie Chart Data
  const biodiversityReports = [
    { name: "Forests", population: 40, color: "#4CAF50", legendFontColor: "#333", legendFontSize: 12 },
    { name: "Wildlife", population: 30, color: "#FFC107", legendFontColor: "#333", legendFontSize: 12 },
    { name: "Water Bodies", population: 20, color: "#03A9F4", legendFontColor: "#333", legendFontSize: 12 },
    { name: "Farmland", population: 10, color: "#E91E63", legendFontColor: "#333", legendFontSize: 12 },
  ];

  const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    decimalPlaces: 0,
    
    color: (opacity = 1) => `rgba(34, 128, 176, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
    style: { borderRadius: 12, },
    propsForDots: { r: "4", strokeWidth: "2", stroke: "#1E88E5" },
  };

  const styles=style(theame,colorsh)

  return (
    <ScrollView style={styles.container} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} automaticallyAdjustContentInsets >
      {/* Header */}
      {/* <Text style={styles.header}>Katsina Biodiversity Dashboard</Text> */}

      {/* Stat Cards */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statTitle}>Total Users</Text>
          <Text style={styles.statValue}>5,432</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statTitle}>Revenue</Text>
          <Text style={styles.statValue}>₦1,240,000</Text>
        </View>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statTitle}>Reports</Text>
        <Text style={styles.statValue}>780</Text>
      </View>

      {/* User Growth */}
      <View style={styles.box}>

      <Text style={styles.chartTitle}>📈 User Growth</Text>
      <LineChart
        data={userGrowth}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        transparent
        fromZero
        bezier
        style={styles.chart}
        />
        </View>

      {/* Revenue */}
      <View style={styles.box}>

      <Text style={styles.chartTitle}>💰 Revenue Trends</Text>
      <BarChart
        data={revenueData}
        width={screenWidth - 20}
        height={220}
        fromZero
        showValuesOnTopOfBars
        backgroundColor={theame.background}
        flatColors={true}
        yAxisInterval={1}
        transparent
        yAxisLabel="₦"
        yLabelsOffset={"-1"}
        chartConfig={chartConfig}
        style={styles.chart}
      />
        </View>

      {/* Biodiversity Reports */}
      <View style={styles.box}>

      <Text style={styles.chartTitle}>🌍 Biodiversity Reports</Text>
      <PieChart
        data={biodiversityReports}
        width={screenWidth - 20}
        height={220}
        transparent

        chartConfig={chartConfig}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
        />
        </View>
      
    </ScrollView>
  );
}

const style =(theame,colorsh)=> StyleSheet.create({
  container: {
    flex: 1,
    marginBottom:'20%',
    backgroundColor:colorsh==="dark"?"#F9FAFB":theame.background,
    padding: 12,
  },
  box:{
    backgroundColor:theame.background,
    borderRadius:10,
    // paddingHorizontal:10
    
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor:theame.background,
    margin: 5,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  statTitle: {
    fontSize: 14,
    color:colorsh==="dark"? "#6B7280":theame.text,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 8,
    margin:10,
    color:theame.text
    // textAlign: "center",
  },
  chart: {
    marginVertical: 8,
    borderRadius: 12,
    color:theame.text,
    backgroundColor:theame.background,
    alignSelf: "center",
  },
});
