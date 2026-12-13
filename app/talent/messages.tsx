import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { MessageCircle, MoreVertical } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function TalentMessagesScreen() {
  const { user } = useAuth();
  const { conversations, recruiters } = useApp();

  const sortedConversations = [...conversations].sort((a, b) => 
    new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity>
          <MoreVertical size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {sortedConversations.length === 0 ? (
        <View style={styles.emptyState}>
          <MessageCircle size={48} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>No messages yet</Text>
          <Text style={styles.emptyText}>
            When recruiters contact you, conversations will appear here
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.content}>
          {sortedConversations.map(conversation => {
            const recruiter = recruiters.find(r => r.id === conversation.participantId);
            return (
              <TouchableOpacity
                key={conversation.id}
                style={styles.conversationCard}
                onPress={() => router.push(`/talent/chat?conversationId=${conversation.id}&participantId=${conversation.participantId}`)}
              >
                <View style={styles.avatarContainer}>
                  <Image 
                    source={{ uri: conversation.participantAvatar || recruiter?.avatar }} 
                    style={styles.avatar} 
                  />
                  {conversation.unreadCount > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadBadgeText}>{conversation.unreadCount}</Text>
                    </View>
                  )}
                </View>
                <View style={styles.conversationInfo}>
                  <View style={styles.conversationHeader}>
                    <Text style={styles.participantName}>{conversation.participantName}</Text>
                    <Text style={styles.messageTime}>
                      {new Date(conversation.lastMessageTime).toLocaleDateString()}
                    </Text>
                  </View>
                  <Text 
                    style={[styles.lastMessage, conversation.unreadCount > 0 && styles.unreadMessage]}
                    numberOfLines={1}
                  >
                    {conversation.lastMessage}
                  </Text>
                  {recruiter && (
                    <Text style={styles.companyName}>{recruiter.company}</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  emptyTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginTop: Spacing.md,
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  conversationCard: {
    flexDirection: 'row',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.background,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  unreadBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  unreadBadgeText: {
    fontSize: Typography.xs,
    fontWeight: Typography.bold,
    color: Colors.background,
  },
  conversationInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  participantName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  messageTime: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  lastMessage: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  unreadMessage: {
    color: Colors.text,
    fontWeight: Typography.medium,
  },
  companyName: {
    fontSize: Typography.xs,
    color: Colors.textDark,
    marginTop: Spacing.xs,
  },
});
