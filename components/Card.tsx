import React, { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

const Card = () => {
  const swipeableRefs = useRef<string | {} | any>({});
  return (
    <Swipeable ref={
      (ref) => {
        swipeableRefs.current['card'] = ref;
      }}
      key={'dd'}
      overshootLeft={false}
      overshootRight={false}
      renderLeftActions={() => (
        <View style={styles.swipeActionLeft}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Delete</Text>
        </View>
      )}
      renderRightActions={() => (
        <View style={styles.swipeActionRight}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Complete</Text>
        </View>
      )}
      onSwipeableOpen={(direction) => {
        if (direction === 'left') {
          console.log('Delete action triggered');
        } else if (direction === 'right') {
          console.log('Complete action triggered');
        }
        // Close the swipeable after action
        swipeableRefs.current['card'].close();
      }}
      
    >
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Morning Jog</Text>
          <Text style={styles.cardDescription}>Jog for 30 minutes every morning to stay fit and healthy.</Text>
          <View style={styles.cardFooter}>
            <View style={styles.streakBadge}>
              <Text style={styles.streakText}>🔥 5-day Streak</Text>
            </View>
            <View style={styles.frequencyBadge}>
              <Text style={styles.frequencyText}>Daily</Text>
            </View>
          </View>
        </View>
      </View>
    </Swipeable>

  )
}

export default Card

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: "#f7f2fa",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },

  cardCompleted: {
    opacity: 0.6,
  },
  cardContent: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#22223b",
  },
  cardDescription: {
    fontSize: 15,
    marginBottom: 16,
    color: "#6c6c80",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3e0",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  streakText: {
    marginLeft: 6,
    color: "#ff9800",
    fontWeight: "bold",
    fontSize: 14,
  },
  frequencyBadge: {
    backgroundColor: "#ede7f6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  frequencyText: {
    color: "#7c4dff",
    fontWeight: "bold",
    fontSize: 12,
    textTransform: "uppercase",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyStateText: {
    color: "#666666",
  },
  swipeActionLeft: {
    justifyContent: "center",
    alignItems: "flex-start",
    flex: 1,
    backgroundColor: "#e53935",
    borderRadius: 18,
    marginBottom: 18,
    marginTop: 2,
    paddingLeft: 16,
  },
  swipeActionRight: {
    justifyContent: "center",
    alignItems: "flex-end",
    flex: 1,
    backgroundColor: "#4caf50",
    borderRadius: 18,
    marginBottom: 18,
    marginTop: 2,
    paddingRight: 16,
  },
})