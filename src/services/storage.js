import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "POTHOLE_REPORTS";

export async function saveReport(report) {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const reports = existing ? JSON.parse(existing) : [];
    reports.push(report);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch (error) {
    console.error("Error saving report:", error);
  }
}

export async function getReports() {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error retrieving reports:", error);
    return [];
  }
}
