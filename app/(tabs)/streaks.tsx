import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const streaks = () => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { fontSize: 24 }]}>Your Streaks</Text>

      <View style={styles.rankingContainer}>
        <Text style={styles.rankingTitle}>Streak Leaderboard</Text>
        <View style={styles.rankingRow}>
          <View style={[styles.rankingBadge, styles.badge1]}>
            <Text style={styles.rankingBadgeText}>1</Text>
          </View>
          <Text style={styles.rankingHabit}>Morning Jog</Text>
          <Text style={styles.rankingStreak}>12-day Streak</Text>
        </View>
        <View style={styles.rankingRow}>
          <View style={[styles.rankingBadge, styles.badge2]}>
            <Text style={styles.rankingBadgeText}>2</Text>
          </View>
          <Text style={styles.rankingHabit}>Evening Yoga</Text>
          <Text style={styles.rankingStreak}>10-day Streak</Text>
        </View>
        <View style={styles.rankingRow}>
          <View style={[styles.rankingBadge, styles.badge3]}>
            <Text style={styles.rankingBadgeText}>3</Text>
          </View>
          <Text style={styles.rankingHabit}>Reading</Text>
          <Text style={styles.rankingStreak}>8-day Streak</Text>
        </View>
      </View>
      <View style={[styles.card, styles.firstCard]}>
        <View style={{ padding: 16 }}>
          <Text style={styles.habitTitle}>Morning Jog</Text>
          <Text style={styles.habitDescription}>Jog for 30 minutes every morning to stay fit and healthy.</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBadge}>
              <Text style={styles.statBadgeText}>🔥 5-day</Text>
              <Text style={styles.statLabel}>Current Streak</Text>
            </View>
            <View style={styles.statBadgeGold}>
              <Text style={styles.statBadgeText}>🏆 12-day</Text>
              <Text style={styles.statLabel}>Best Streak</Text>
            </View>
            <View style={styles.statBadgeGreen}>
              <Text style={styles.statBadgeText}>75%</Text>
              <Text style={styles.statLabel}>Completion</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

export default streaks

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  firstCard: {
    borderWidth: 2,
    borderColor: "#7c4dff",
  },
  habitTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 2,
  },
  habitDescription: {
    color: "#6c6c80",
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    marginTop: 8,
  },
  statBadge: {
    backgroundColor: "#fff3e0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: "center",
    minWidth: 60,
  },
  statBadgeGold: {
    backgroundColor: "#fffde7",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: "center",
    minWidth: 60,
  },
  statBadgeGreen: {
    backgroundColor: "#e8f5e9",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: "center",
    minWidth: 60,
  },
  statBadgeText: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#22223b",
  },
  statLabel: {
    fontSize: 11,
    color: "#888",
    marginTop: 2,
    fontWeight: "500",
  },

  rankingContainer: {
    marginBottom: 24,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  rankingTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 12,
    color: "#7c4dff",
    letterSpacing: 0.5,
  },
  rankingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    paddingBottom: 8,
  },
  rankingBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "#e0e0e0",
  },
  badge1: { backgroundColor: "#ffd700" }, // gold
  badge2: { backgroundColor: "#c0c0c0" }, // silver
  badge3: { backgroundColor: "#cd7f32" }, // bronze

  rankingBadgeText: {
    fontWeight: "bold",
    color: "#fff",
    fontSize: 15,
  },

  rankingHabit: {
    flex: 1,
    fontSize: 15,
    color: "#333",
    fontWeight: "600",
  },
  rankingStreak: {
    fontSize: 14,
    color: "#7c4dff",
    fontWeight: "bold",
  },
})