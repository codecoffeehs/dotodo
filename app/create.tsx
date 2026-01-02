import { useTaskStore } from "@/store/useTaskStore";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { SafeAreaView } from "react-native-safe-area-context";

type RepeatType = "none" | "daily" | "weekly" | "monthly";

const REPEAT_OPTIONS: { label: string; value: RepeatType }[] = [
  { label: "Never", value: "none" },
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
];

const CreateTodo = () => {
  const router = useRouter();
  const isDark = useColorScheme() === "dark";
  const { isLoading, createTask } = useTaskStore();

  const [title, setTitle] = useState("");
  const [remindMe, setRemindMe] = useState(false);
  const [repeat, setRepeat] = useState<RepeatType>("none");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() + 10, 0, 0);
    return d;
  });

  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [timePickerVisible, setTimePickerVisible] = useState(false);

  const colors = {
    background: isDark ? "#000000" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#000000",
    subText: isDark ? "#636366" : "#8E8E93",
    inputBg: isDark ? "#121212" : "#F9F9F9",
    accent: "#6366F1",
    border: isDark ? "#1C1C1E" : "#E5E5E5",
    error: "#FF3B30",
  };

  const reminderDateTime = useMemo(() => {
    const d = new Date(date);
    d.setHours(time.getHours(), time.getMinutes(), 0, 0);
    return d;
  }, [date, time]);

  const isPastTime = reminderDateTime.getTime() <= Date.now();
  const isFormValid = title.trim().length > 0 && (!remindMe || !isPastTime);

  const handleDateConfirm = (selectedDate: Date) => {
    setDatePickerVisible(false);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      Alert.alert("Date in the past", "Please select today or a future date.");
      return;
    }
    setDate(selectedDate);
  };

  const handleTimeConfirm = (selectedTime: Date) => {
    setTimePickerVisible(false);
    const combined = new Date(date);
    combined.setHours(selectedTime.getHours(), selectedTime.getMinutes(), 0, 0);

    if (combined.getTime() <= Date.now()) {
      Alert.alert(
        "Time in the past",
        "This time has already passed. Please pick a future time.",
      );
      // Auto-reset to a valid time
      const future = new Date();
      future.setMinutes(future.getMinutes() + 10);
      setTime(future);
    } else {
      setTime(selectedTime);
    }
  };

  const handleSave = async () => {
    if (!isFormValid) return;
    try {
      await createTask({
        title,
        due: reminderDateTime.toISOString(),
      });
      router.back();
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "Failed to save task.");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.headerAction}
          >
            <Text style={[styles.headerActionText, { color: colors.subText }]}>
              Cancel
            </Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            New Task
          </Text>
          <TouchableOpacity
            onPress={handleSave}
            disabled={!isFormValid || isLoading}
            style={styles.headerAction}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color={colors.accent} />
            ) : (
              <Text
                style={[
                  styles.headerActionText,
                  {
                    color: isFormValid ? colors.accent : colors.subText,
                    fontWeight: "700",
                  },
                ]}
              >
                Done
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* TITLE INPUT */}
          <TextInput
            placeholder="Title"
            placeholderTextColor={isDark ? "#3A3A3C" : "#C7C7CC"}
            style={[styles.input, { color: colors.text }]}
            value={title}
            onChangeText={setTitle}
            multiline
            autoFocus
            selectionColor={colors.accent}
          />

          {/* SETTINGS AREA */}
          <View style={styles.settingsSection}>
            <View
              style={[
                styles.row,
                { borderBottomWidth: 1, borderColor: colors.border },
              ]}
            >
              <View style={styles.rowLabelGroup}>
                <Text style={[styles.rowLabel, { color: colors.text }]}>
                  Reminder
                </Text>
              </View>
              <Switch
                value={remindMe}
                trackColor={{
                  false: isDark ? "#3A3A3C" : "#D1D1D6",
                  true: colors.accent,
                }}
                ios_backgroundColor={isDark ? "#3A3A3C" : "#D1D1D6"}
                onValueChange={setRemindMe}
              />
            </View>

            {remindMe && (
              <View style={styles.optionsWrapper}>
                {/* DATE/TIME SELECTORS */}
                <View style={styles.dateTimeContainer}>
                  <TouchableOpacity
                    onPress={() => setDatePickerVisible(true)}
                    style={[
                      styles.glassBtn,
                      { backgroundColor: colors.inputBg },
                    ]}
                  >
                    <Text style={[styles.glassBtnText, { color: colors.text }]}>
                      {date.toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                      })}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setTimePickerVisible(true)}
                    style={[
                      styles.glassBtn,
                      { backgroundColor: colors.inputBg },
                    ]}
                  >
                    <Text style={[styles.glassBtnText, { color: colors.text }]}>
                      {time.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* REPEAT SELECTOR */}
                <Text style={styles.sectionHeading}>REPEAT</Text>
                <View style={styles.pillContainer}>
                  {REPEAT_OPTIONS.map((opt) => {
                    const active = repeat === opt.value;
                    return (
                      <TouchableOpacity
                        key={opt.value}
                        onPress={() => setRepeat(opt.value)}
                        style={[
                          styles.pill,
                          { borderColor: colors.border },
                          active && {
                            backgroundColor: colors.text,
                            borderColor: colors.text,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            { color: active ? colors.background : colors.text },
                          ]}
                        >
                          {opt.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        </View>

        {/* BOTTOM VALIDATION ERROR */}
        {remindMe && isPastTime && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Please select a future time</Text>
          </View>
        )}

        <DateTimePickerModal
          isVisible={datePickerVisible}
          mode="date"
          date={date}
          onConfirm={handleDateConfirm}
          onCancel={() => setDatePickerVisible(false)}
        />
        <DateTimePickerModal
          isVisible={timePickerVisible}
          mode="time"
          date={time}
          onConfirm={handleTimeConfirm}
          onCancel={() => setTimePickerVisible(false)}
        />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    height: 54,
  },
  headerAction: { minWidth: 60, alignItems: "center" },
  headerActionText: { fontSize: 17 },
  headerTitle: { fontSize: 17, fontWeight: "600" },
  content: { flex: 1, paddingHorizontal: 24 },
  input: {
    fontSize: 32,
    fontWeight: "600",
    marginTop: 20,
    minHeight: 120,
    textAlignVertical: "top",
    letterSpacing: -1,
  },
  settingsSection: { marginTop: 40 },
  rowLabelGroup: {
    flexDirection: "column",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  rowLabel: { fontSize: 18, fontWeight: "500" },
  optionsWrapper: { marginTop: 24 },
  dateTimeContainer: { flexDirection: "row", gap: 12, marginBottom: 32 },
  glassBtn: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: "center",
  },
  glassBtnText: { fontSize: 16, fontWeight: "600" },
  sectionHeading: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8E8E93",
    marginBottom: 16,
    letterSpacing: 1.2,
  },
  pillContainer: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillText: { fontSize: 14, fontWeight: "500" },
  errorContainer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  errorText: { color: "#FF3B30", fontWeight: "600", fontSize: 14 },
});

export default CreateTodo;
