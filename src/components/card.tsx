import api from "@/utils/crud-api";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CardProps {
  phone: {
    id: string | number;
    name: string;
    sect: string;
    tel: string;
  };
  onDeleteSuccess: () => void;
}

export default function Card({
  phone,
  onDeleteSuccess,
}: CardProps) {
  const isTCT = phone.sect.toUpperCase() === "TCT";

  const executeDelete = async () => {
    try {
      await api.delete(`/phones/${phone.id}`);

      console.log("DELETE SUCCESS:", phone.id);

      onDeleteSuccess();
    } catch (error) {
      console.log("DELETE API ERROR:", error);

      if (Platform.OS !== "web") {
        Alert.alert(
          "Unable to Delete",
          "The contact could not be deleted. Please try again."
        );
      }
    }
  };

  const handleDelete = () => {
    const confirmMessage =
      `Are you sure you want to delete ${phone.name}?`;

    if (Platform.OS === "web") {
      if (window.confirm(confirmMessage)) {
        executeDelete();
      }
    } else {
      Alert.alert(
        "Delete Contact",
        confirmMessage,
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Delete",
            style: "destructive",
            onPress: executeDelete,
          },
        ]
      );
    }
  };

  const avatarText = phone.name
    ? phone.name.trim().charAt(0).toUpperCase()
    : "?";

  return (
    <View style={styles.card}>
      {/* Avatar */}
      <LinearGradient
        colors={
          isTCT
            ? ["#C776F5", "#8B5CF6"]
            : ["#FF7BAA", "#FF4F8B"]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatar}
      >
        <Text style={styles.avatarText}>
          {avatarText}
        </Text>
      </LinearGradient>

      {/* Contact Information */}
      <View style={styles.infoContainer}>
        <Text
          style={styles.name}
          numberOfLines={1}
        >
          {phone.name}
        </Text>

        <View style={styles.detailsRow}>
          <View
            style={[
              styles.badge,
              isTCT
                ? styles.tctBadge
                : styles.cedBadge,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                isTCT
                  ? styles.tctText
                  : styles.cedText,
              ]}
            >
              {phone.sect}
            </Text>
          </View>

          <View style={styles.phoneContainer}>
            <Text
              style={[
                styles.phoneSymbol,
                isTCT
                  ? styles.phonePurple
                  : styles.phonePink,
              ]}
            >
              ☎
            </Text>

            <Text style={styles.phoneText}>
              {phone.tel}
            </Text>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionContainer}>
        <Link
          href={{
            pathname: "/editPhone",
            params: {
              id: String(phone.id),
              name: phone.name,
              sect: phone.sect,
              tel: phone.tel,
            },
          }}
          asChild
        >
          <TouchableOpacity
            style={[
              styles.actionButton,
              isTCT
                ? styles.editPurple
                : styles.editPink,
            ]}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.editSymbol,
                isTCT
                  ? styles.editPurpleText
                  : styles.editPinkText,
              ]}
            >
              ✎
            </Text>

            <Text
              style={[
                styles.actionText,
                isTCT
                  ? styles.editPurpleText
                  : styles.editPinkText,
              ]}
            >
              Edit
            </Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity
          onPress={handleDelete}
          style={[
            styles.actionButton,
            styles.deleteButton,
          ]}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteSymbol}>
            ×
          </Text>

          <Text
            style={[
              styles.actionText,
              styles.deleteText,
            ]}
          >
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 108,

    marginHorizontal: 18,
    marginVertical: 5,

    padding: 14,

    backgroundColor: "#FFFFFF",

    borderRadius: 20,

    borderWidth: 1,
    borderColor: "#ECECF3",

    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#9595AA",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,

    elevation: 2,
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
    color: "#FFFFFF",

    fontSize: 23,
    fontWeight: "900",
  },

  // =========================
  // CONTACT INFORMATION
  // =========================
  infoContainer: {
    flex: 1,

    justifyContent: "center",

    paddingRight: 8,
  },

  name: {
    fontSize: 16,

    fontWeight: "800",

    color: "#1C1C2E",

    marginBottom: 6,
  },

  detailsRow: {
    flexDirection: "row",

    alignItems: "center",

    flexWrap: "wrap",

    gap: 8,
  },

  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,

    borderRadius: 999,
  },

  cedBadge: {
    backgroundColor: "#FFF0F6",
  },

  tctBadge: {
    backgroundColor: "#F3EEFF",
  },

  badgeText: {
    fontSize: 11,

    fontWeight: "900",
  },

  cedText: {
    color: "#FF4F8B",
  },

  tctText: {
    color: "#8B5CF6",
  },

  phoneContainer: {
    flexDirection: "row",

    alignItems: "center",

    gap: 5,
  },

  phoneSymbol: {
    fontSize: 13,
  },

  phonePink: {
    color: "#FF4F8B",
  },

  phonePurple: {
    color: "#8B5CF6",
  },

  phoneText: {
    fontSize: 12,

    color: "#6B6B7D",

    fontWeight: "600",
  },

  // =========================
  // ACTION BUTTONS
  // =========================
  actionContainer: {
    gap: 7,
  },

  actionButton: {
    minWidth: 70,

    height: 34,

    paddingHorizontal: 10,

    borderRadius: 11,

    flexDirection: "row",

    justifyContent: "center",
    alignItems: "center",

    gap: 5,
  },

  editPink: {
    backgroundColor: "#FFF0F6",
  },

  editPurple: {
    backgroundColor: "#F3EEFF",
  },

  editSymbol: {
    fontSize: 16,

    fontWeight: "900",
  },

  editPinkText: {
    color: "#FF4F8B",
  },

  editPurpleText: {
    color: "#8B5CF6",
  },

  deleteButton: {
    backgroundColor: "#FFF1F3",
  },

  deleteSymbol: {
    color: "#E84C67",

    fontSize: 18,

    fontWeight: "700",

    lineHeight: 19,
  },

  deleteText: {
    color: "#E84C67",
  },

  actionText: {
    fontSize: 11,

    fontWeight: "800",
  },
});