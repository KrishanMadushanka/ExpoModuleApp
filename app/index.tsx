import {
  ExpoFSCalendarEvent,
  ExpoFSCalendarMonthEvent,
  ExpoFsCalendarView,
  FSCalendarRef,
} from "@/modules/expo-fs-calendar";
import { useRef, useState } from "react";
import {
  Button,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [currentMonth, setCurrentMonth] = useState<string>("");
  const calendarRef = useRef<FSCalendarRef>(null);

  const handleDateSelected = (event: ExpoFSCalendarEvent) => {
    setSelectedDate(event.nativeEvent.date);
  };

  const handleMonthChanged = (event: ExpoFSCalendarMonthEvent) => {
    setCurrentMonth(event.nativeEvent.month);
  };

  const goToToday = () => {
    const today = new Date().toISOString().split('T')[0];
    calendarRef.current?.setCurrentPage(today);
  };

  const addEventToday = () => {
    const today = new Date().toISOString().split("T")[0];
    if (calendarRef.current) {
      calendarRef.current.addEvent(today);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>FSCalendar With Expo Example</Text>
          {selectedDate ? (
            <Text style={styles.selectedText}>
              Selected Date: {selectedDate}
            </Text>
          ) : null}
          {currentMonth ? (
            <Text style={styles.selectedText}>
              Selected Month: {currentMonth}
            </Text>
          ) : null}
        </View>

        <ExpoFsCalendarView
          ref={calendarRef}
          style={styles.calendar}
          selectedDate="2025-12-01"
          onDateSelected={handleDateSelected}
          onMonthChanged={handleMonthChanged}
        />

        <View style={styles.buttonContainer}>
          <Button title="Add Event Today" onPress={addEventToday} />
          <View style={styles.spacing} />
          <Button title="Go to Today" onPress={goToToday} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    padding: 20,
    backgroundColor: "white",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  selectedText: {
    fontSize: 16,
    color: "#666",
  },
  calendar: {
    width: "100%",
    backgroundColor: "white",
    aspectRatio: 0.9,
  },
  buttonContainer: {
    padding: 20,
  },
  spacing: {
    height: 10,
  },
});
