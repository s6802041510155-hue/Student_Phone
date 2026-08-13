import api from "@/utils/crud-api";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export interface Phone {
  id: string | number;
  name: string;
  sect: string;
  tel: string;
}

export default function Index() {
  const [data, setData] = useState<Phone[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // =========================
  // GET DATA
  // =========================
  const getData = useCallback(async () => {
    try {
      console.log("Loading contacts...");

      const response = await api.get("/phones");

      console.log("GET SUCCESS:", response.data);

      setData(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.log("GET ERROR:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Reload data whenever this screen gets focus
  useFocusEffect(
    useCallback(() => {
      getData();
    }, [getData]),
  );

  // =========================
  // DELETE
  // =========================
  const deletePhone = async (id: string | number) => {
    try {
      await api.delete(`/phones/${id}`);

      console.log("DELETE SUCCESS:", id);

      setData((oldData) =>
        oldData.filter((item) => String(item.id) !== String(id)),
      );

      // Alert after successful deletion
      if (Platform.OS !== "web") {
        Alert.alert("Deleted", "The contact has been deleted successfully.");
      }
    } catch (error) {
      console.log("DELETE ERROR:", error);

      if (Platform.OS === "web") {
        window.alert("Unable to delete this contact.");
      } else {
        Alert.alert("Delete Failed", "Unable to delete this contact.");
      }
    }
  };

  // =========================
  // DELETE CONFIRMATION
  // =========================
  const confirmDelete = (item: Phone) => {
    const message = `Are you sure you want to delete ${item.name}?`;

    // Web
    if (Platform.OS === "web") {
      const confirmed = window.confirm(message);

      if (confirmed) {
        deletePhone(item.id);
      }

      return;
    }

    // Android / iOS
    Alert.alert("Delete Contact", message, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deletePhone(item.id),
      },
    ]);
  };

  // =========================
  // SEARCH
  // =========================
  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return data;
    }

    return data.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.sect.toLowerCase().includes(keyword) ||
        item.tel.toLowerCase().includes(keyword),
    );
  }, [data, search]);

  // =========================
  // AVATAR COLOR
  // =========================
  const getAvatarColors = (sect: string) => {
    if (sect.toUpperCase() === "TCT") {
      return ["#C776F5", "#8B5CF6"] as const;
    }

    return ["#FF7BAA", "#FF4F8B"] as const;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ========================= */}
      {/* GRADIENT HEADER */}
      {/* ========================= */}

      <LinearGradient
        colors={["#FFB4CC", "#E9C6F5", "#C9DBFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* Decorative dots */}
        <View style={styles.dots}>
          {Array.from({
            length: 9,
          }).map((_, index) => (
            <View key={index} style={styles.dot} />
          ))}
        </View>

        <View style={styles.headerTopRow}>
          <View style={styles.headerTextBlock}>
            <Text style={styles.hello}>Hello! 👋</Text>

            <Text style={styles.title}>Student Phones</Text>

            <Text style={styles.subtitle}>Student contact directory</Text>
          </View>

          {/* ADD BUTTON */}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/addPhone")}
            activeOpacity={0.85}
          >
            <Text style={styles.addPlus}>＋</Text>

            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* ========================= */}
        {/* SEARCH */}
        {/* ========================= */}

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search name, section, or phone..."
            placeholderTextColor="#9B99A9"
            value={search}
            onChangeText={setSearch}
          />

          {search !== "" ? (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearch("")}
              activeOpacity={0.8}
            >
              <Text style={styles.clearText}>×</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.filterBadge}>
              <Text style={styles.filterText}>≡</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      {/* ========================= */}
      {/* CONTENT */}
      {/* ========================= */}

      <View style={styles.content}>
        <View style={styles.countBadge}>
          <Text style={styles.countIcon}>♙</Text>

          <Text style={styles.countText}>
            {data.length} {data.length === 1 ? "contact" : "contacts"}
          </Text>
        </View>

        {/* ========================= */}
        {/* LOADING */}
        {/* ========================= */}

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#FF4F8B" />

            <Text style={styles.loadingText}>Loading contacts...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredData}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              filteredData.length === 0
                ? styles.emptyList
                : styles.listContainer
            }
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  setRefreshing(true);
                  getData();
                }}
                tintColor="#FF4F8B"
                colors={["#FF4F8B"]}
              />
            }
            // =========================
            // CONTACT CARD
            // =========================
            renderItem={({ item }) => (
              <View style={styles.card}>
                {/* AVATAR */}
                <LinearGradient
                  colors={getAvatarColors(item.sect)}
                  start={{
                    x: 0,
                    y: 0,
                  }}
                  end={{
                    x: 1,
                    y: 1,
                  }}
                  style={styles.avatar}
                >
                  <Text style={styles.avatarText}>
                    {item.name.trim().charAt(0).toUpperCase() || "?"}
                  </Text>
                </LinearGradient>

                {/* CONTACT INFORMATION */}
                <View style={styles.cardContent}>
                  <Text style={styles.name}>{item.name}</Text>

                  {/* SECTION */}
                  <View
                    style={[
                      styles.sectionBadge,

                      item.sect.toUpperCase() === "TCT"
                        ? styles.tctBadge
                        : styles.cedBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sectionText,

                        item.sect.toUpperCase() === "TCT"
                          ? styles.tctText
                          : styles.cedText,
                      ]}
                    >
                      {item.sect}
                    </Text>
                  </View>

                  {/* PHONE */}
                  <View style={styles.phoneRow}>
                    <Text
                      style={[
                        styles.phoneIcon,

                        item.sect.toUpperCase() === "TCT"
                          ? styles.phonePurple
                          : styles.phonePink,
                      ]}
                    >
                      ☎
                    </Text>

                    <Text style={styles.phoneText}>{item.tel}</Text>
                  </View>
                </View>

                {/* ========================= */}
                {/* ACTION BUTTONS */}
                {/* ========================= */}

                <View style={styles.actionContainer}>
                  {/* EDIT */}
                  <TouchableOpacity
                    style={[
                      styles.actionButton,

                      item.sect.toUpperCase() === "TCT"
                        ? styles.editPurple
                        : styles.editPink,
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: "/editPhone",

                        params: {
                          id: String(item.id),
                          name: item.name,
                          sect: item.sect,
                          tel: item.tel,
                        },
                      })
                    }
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.actionIcon,

                        item.sect.toUpperCase() === "TCT"
                          ? styles.actionPurpleText
                          : styles.actionPinkText,
                      ]}
                    >
                      ✎
                    </Text>
                  </TouchableOpacity>

                  {/* DELETE */}
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => confirmDelete(item)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.deleteIcon}>🗑</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            // =========================
            // EMPTY STATE
            // =========================
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <LinearGradient
                  colors={["#FFE3EF", "#EEE4FF", "#E2F1FF"]}
                  style={styles.emptyIconCircle}
                >
                  <Text style={styles.emptyIcon}>♙♙</Text>
                </LinearGradient>

                <Text style={styles.emptyTitle}>
                  {search ? "No matching contacts" : "No contacts yet"}
                </Text>

                <Text style={styles.emptySubtitle}>
                  {search
                    ? "Try another name, section, or phone number."
                    : "Tap Add to create your first student contact."}
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

// =========================
// STYLES
// =========================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FD",
  },

  // =========================
  // HEADER
  // =========================

  header: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 32,

    borderBottomLeftRadius: 38,
    borderBottomRightRadius: 38,

    overflow: "hidden",
  },

  dots: {
    position: "absolute",

    right: 28,
    top: 24,

    width: 44,

    flexDirection: "row",
    flexWrap: "wrap",

    gap: 7,
  },

  dot: {
    width: 4,
    height: 4,

    borderRadius: 2,

    backgroundColor: "rgba(255,255,255,0.9)",
  },

  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerTextBlock: {
    flex: 1,
  },

  hello: {
    fontSize: 15,

    color: "#FF4F8B",

    fontWeight: "800",

    marginBottom: 4,
  },

  title: {
    fontSize: 30,

    fontWeight: "900",

    color: "#1C1C2E",

    letterSpacing: -0.7,
  },

  subtitle: {
    fontSize: 13,

    color: "#66667A",

    fontWeight: "500",

    marginTop: 4,
  },

  // =========================
  // ADD BUTTON
  // =========================

  addButton: {
    width: 62,
    height: 72,

    borderRadius: 18,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",
    alignItems: "center",
  },

  addPlus: {
    fontSize: 25,

    color: "#FF4F8B",

    fontWeight: "500",

    lineHeight: 27,
  },

  addText: {
    fontSize: 12,

    color: "#FF4F8B",

    fontWeight: "800",

    marginTop: 1,
  },

  // =========================
  // SEARCH
  // =========================

  searchContainer: {
    height: 54,

    marginTop: 22,

    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 15,

    gap: 10,
  },

  searchIcon: {
    fontSize: 24,

    color: "#818093",

    width: 24,

    textAlign: "center",
  },

  searchInput: {
    flex: 1,

    height: "100%",

    fontSize: 14,

    color: "#242435",
  },

  clearButton: {
    width: 29,
    height: 29,

    borderRadius: 14.5,

    backgroundColor: "#FF4F8B",

    alignItems: "center",
    justifyContent: "center",
  },

  clearText: {
    color: "#FFFFFF",

    fontSize: 20,

    lineHeight: 21,
  },

  filterBadge: {
    width: 31,
    height: 31,

    borderRadius: 11,

    backgroundColor: "#FFF0F6",

    alignItems: "center",
    justifyContent: "center",
  },

  filterText: {
    fontSize: 18,

    color: "#FF4F8B",

    fontWeight: "800",

    transform: [
      {
        rotate: "90deg",
      },
    ],
  },

  // =========================
  // CONTENT
  // =========================

  content: {
    flex: 1,

    paddingHorizontal: 18,

    paddingTop: 14,
  },

  countBadge: {
    alignSelf: "flex-start",

    flexDirection: "row",

    alignItems: "center",

    gap: 6,

    backgroundColor: "#FFFFFF",

    paddingVertical: 7,
    paddingHorizontal: 12,

    borderRadius: 999,

    marginBottom: 10,

    borderWidth: 1,
    borderColor: "#EEEEF5",
  },

  countIcon: {
    fontSize: 15,

    color: "#8B5CF6",
  },

  countText: {
    fontSize: 12,

    fontWeight: "800",

    color: "#626276",
  },

  // =========================
  // LIST
  // =========================

  listContainer: {
    paddingBottom: 28,

    gap: 10,
  },

  card: {
    minHeight: 108,

    backgroundColor: "#FFFFFF",

    borderRadius: 20,

    borderWidth: 1,

    borderColor: "#ECECF3",

    padding: 14,

    flexDirection: "row",

    alignItems: "center",
  },

  // =========================
  // AVATAR
  // =========================

  avatar: {
    width: 58,
    height: 58,

    borderRadius: 29,

    justifyContent: "center",
    alignItems: "center",

    marginRight: 14,
  },

  avatarText: {
    fontSize: 23,

    fontWeight: "900",

    color: "#FFFFFF",
  },

  // =========================
  // CONTACT
  // =========================

  cardContent: {
    flex: 1,
  },

  name: {
    fontSize: 16,

    fontWeight: "800",

    color: "#1C1C2E",
  },

  sectionBadge: {
    alignSelf: "flex-start",

    marginTop: 5,

    paddingHorizontal: 9,
    paddingVertical: 3,

    borderRadius: 999,
  },

  cedBadge: {
    backgroundColor: "#FFF0F6",
  },

  tctBadge: {
    backgroundColor: "#F3EEFF",
  },

  sectionText: {
    fontSize: 11,

    fontWeight: "900",
  },

  cedText: {
    color: "#FF4F8B",
  },

  tctText: {
    color: "#8B5CF6",
  },

  phoneRow: {
    flexDirection: "row",

    alignItems: "center",

    gap: 6,

    marginTop: 7,
  },

  phoneIcon: {
    fontSize: 14,
  },

  phonePink: {
    color: "#FF4F8B",
  },

  phonePurple: {
    color: "#8B5CF6",
  },

  phoneText: {
    fontSize: 13,

    color: "#66667B",

    fontWeight: "500",
  },

  // =========================
  // ACTIONS
  // =========================

  actionContainer: {
    gap: 8,
  },

  actionButton: {
    width: 40,
    height: 36,

    borderRadius: 12,

    alignItems: "center",
    justifyContent: "center",
  },

  editPink: {
    backgroundColor: "#FFF0F6",
  },

  editPurple: {
    backgroundColor: "#F3EEFF",
  },

  actionIcon: {
    fontSize: 20,

    fontWeight: "900",
  },

  actionPinkText: {
    color: "#FF4F8B",
  },

  actionPurpleText: {
    color: "#8B5CF6",
  },

  deleteButton: {
    width: 40,
    height: 36,

    borderRadius: 12,

    backgroundColor: "#FFF1F3",

    alignItems: "center",
    justifyContent: "center",
  },

  deleteIcon: {
    fontSize: 15,
  },

  // =========================
  // LOADING
  // =========================

  center: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,

    color: "#85859A",

    fontSize: 13,

    fontWeight: "500",
  },

  // =========================
  // EMPTY
  // =========================

  emptyList: {
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    paddingHorizontal: 30,

    paddingBottom: 80,
  },

  emptyIconCircle: {
    width: 84,
    height: 84,

    borderRadius: 30,

    justifyContent: "center",
    alignItems: "center",
  },

  emptyIcon: {
    fontSize: 27,

    color: "#8B5CF6",
  },

  emptyTitle: {
    fontSize: 17,

    fontWeight: "800",

    color: "#242435",

    marginTop: 16,
  },

  emptySubtitle: {
    fontSize: 13,

    color: "#8C8B9D",

    marginTop: 6,

    lineHeight: 19,

    textAlign: "center",
  },
});
