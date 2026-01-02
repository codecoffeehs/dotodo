import { useAuthStore } from "@/store/useAuthStore";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  useColorScheme,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* ───────────────── TYPES ───────────────── */

type Theme = {
  background: ViewStyle;
  card: ViewStyle;
  iconBg: ViewStyle;
  text: TextStyle;
  muted: string;
  primary: string;
};

/* ───────────────── COMPONENT ───────────────── */

const ProfilePage: React.FC = () => {
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const theme = isDark ? dark : light;

  const { logout, isLoading } = useAuthStore();

  const handleLogout = async (): Promise<void> => {
    await logout();
    router.replace("/");
  };

  return (
    <SafeAreaView style={[styles.container, theme.background]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header theme={theme} />

        <Section title="Account" theme={theme}>
          <SettingItem
            icon="person-outline"
            label="Edit Profile"
            theme={theme}
          />
          <SettingItem
            icon="shield-checkmark-outline"
            label="Privacy & Security"
            theme={theme}
          />
          <SettingItem
            icon="notifications-outline"
            label="Notifications"
            theme={theme}
          />
        </Section>

        <Section title="Support" theme={theme}>
          <SettingItem
            icon="help-circle-outline"
            label="Help Center"
            theme={theme}
          />
          <SettingItem
            icon="chatbubble-ellipses-outline"
            label="Send Feedback"
            theme={theme}
          />
          <SettingItem
            icon="information-circle-outline"
            label="About App"
            theme={theme}
          />
        </Section>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={isLoading}
        >
          <Ionicons name="log-out-outline" size={20} color="#FF5252" />
          <Text style={styles.logoutText}>
            {isLoading ? "Logging out..." : "Logout"}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.versionText, { color: theme.muted }]}>
          dotodo v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfilePage;

/* ───────────────── SUB COMPONENTS ───────────────── */

type HeaderProps = {
  theme: Theme;
};

const Header: React.FC<HeaderProps> = ({ theme }) => (
  <View style={styles.header}>
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>JD</Text>
    </View>
    <Text style={[styles.userName, theme.text]}>John Doe</Text>
    <Text style={[styles.userEmail, { color: theme.muted }]}>
      john.doe@dotodo.com
    </Text>
  </View>
);

type SectionProps = {
  title: string;
  children: React.ReactNode;
  theme: Theme;
};

const Section: React.FC<SectionProps> = ({ title, children, theme }) => (
  <View style={styles.section}>
    <Text style={[styles.sectionTitle, { color: theme.muted }]}>{title}</Text>
    {children}
  </View>
);

type SettingItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  theme: Theme;
};

const SettingItem: React.FC<SettingItemProps> = ({ icon, label, theme }) => (
  <TouchableOpacity style={[styles.settingItem, theme.card]}>
    <View style={styles.settingLeft}>
      <View style={[styles.iconContainer, theme.iconBg]}>
        <Ionicons name={icon} size={20} color={theme.primary} />
      </View>
      <Text style={[styles.settingLabel, theme.text]}>{label}</Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color={theme.muted} />
  </TouchableOpacity>
);

/* ───────────────── STYLES ───────────────── */

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    alignItems: "center",
    marginVertical: 30,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "800",
  },
  userName: {
    fontSize: 22,
    fontWeight: "800",
  },
  userEmail: {
    fontSize: 14,
    marginTop: 4,
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 12,
    textTransform: "uppercase",
  },

  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 18,
    marginBottom: 10,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
  },

  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "rgba(255,82,82,0.12)",
  },
  logoutText: {
    marginLeft: 10,
    color: "#FF5252",
    fontSize: 16,
    fontWeight: "700",
  },

  versionText: {
    textAlign: "center",
    marginVertical: 30,
    fontSize: 12,
  },
});

/* ───────────────── THEMES ───────────────── */

const light: Theme = {
  background: { backgroundColor: "#F9FAFB" },
  card: { backgroundColor: "#FFFFFF" },
  iconBg: { backgroundColor: "#EEF2FF" },
  text: { color: "#111827" },
  muted: "#6B7280",
  primary: "#6366F1",
};

const dark: Theme = {
  background: { backgroundColor: "#0F172A" },
  card: { backgroundColor: "#1E293B" },
  iconBg: { backgroundColor: "#1E293B" },
  text: { color: "#F8FAFC" },
  muted: "#94A3B8",
  primary: "#818CF8",
};
