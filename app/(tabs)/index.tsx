import { useTaskStore } from "@/store/useTaskStore";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomePage = () => {
  const isDark = useColorScheme() === "dark";
  const router = useRouter();

  /* -------------------- Store -------------------- */
  const { tasks, fetchTasks, isLoading, toggleTask } = useTaskStore();

  /* -------------------- State -------------------- */
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasks().catch(() => {});
    setRefreshing(false);
  };

  /* -------------------- Theme -------------------- */
  const colors = {
    background: isDark ? "#000000" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#000000",
    subText: isDark ? "#636366" : "#8E8E93",
    card: isDark ? "#121212" : "#F9F9F9",
    accent: "#6366F1",
    border: isDark ? "#1C1C1E" : "#F2F2F7",
  };

  /* -------------------- Render Item -------------------- */
  const renderTask = ({ item }: { item: any }) => {
    const timeStr = item.due
      ? new Date(item.due).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";

    return (
      <View style={[styles.taskItem, { borderBottomColor: colors.border }]}>
        <Pressable
          onPress={() => toggleTask(item.id)}
          style={[
            styles.checkbox,
            { borderColor: item.isCompleted ? colors.accent : colors.subText },
            item.isCompleted && { backgroundColor: colors.accent },
          ]}
        >
          {item.isCompleted && <Text style={styles.checkMark}>✓</Text>}
        </Pressable>

        <View style={styles.taskContent}>
          <Text
            style={[
              styles.taskTitle,
              { color: colors.text },
              item.isCompleted && {
                textDecorationLine: "line-through",
                color: colors.subText,
              },
            ]}
          >
            {item.title}
          </Text>
          {timeStr && (
            <Text style={[styles.taskTime, { color: colors.subText }]}>
              {timeStr}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* GREETING & HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.dateText, { color: colors.subText }]}>
            {new Date()
              .toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })
              .toUpperCase()}
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>Today</Text>
        </View>

        <Pressable
          onPress={() => router.push("/create")}
          style={[styles.addBtn, { backgroundColor: colors.text }]}
        >
          <Text style={[styles.addIcon, { color: colors.background }]}>+</Text>
        </Pressable>
      </View>

      {/* TASK LIST */}
      {isLoading && !refreshing ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderTask}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.accent}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={[styles.emptyEmoji, { opacity: isDark ? 0.5 : 1 }]}>
                ✨
              </Text>
              <Text style={[styles.emptyText, { color: colors.subText }]}>
                Everything is clear.{"\n"}Enjoy your day.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  dateText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: -1,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  addIcon: {
    fontSize: 24,
    fontWeight: "300",
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  checkMark: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "500",
    letterSpacing: -0.2,
  },
  taskTime: {
    fontSize: 13,
    marginTop: 2,
    fontWeight: "400",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    marginTop: 100,
    alignItems: "center",
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "500",
  },
});
