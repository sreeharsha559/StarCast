import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Send, ArrowLeft, MoreVertical, User } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterChatScreen() {
  const { conversationId, participantId } = useLocalSearchParams<{ conversationId: string; participantId: string }>();
  const { user } = useAuth();
  const { messages, talents, addMessage, updateConversation, addConversation } = useApp();
  
  const [messageText, setMessageText] = useState('');
  const scrollViewRef = useRef<any>(null);

  const talent = talents.find(t => t.id === participantId);
  const conversationMessages = messages.filter(
    m => (m.senderId === user?.id && m.receiverId === participantId) ||
        (m.senderId === participantId && m.receiverId === user?.id)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [conversationMessages.length]);

  const handleSend = async () => {
    if (!messageText.trim() || !user || !talent) return;

    const newMessage = {
      id: `msg_${Date.now()}`,
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar,
      receiverId: talent.id,
      receiverName: talent.name,
      content: messageText.trim(),
      timestamp: new Date().toISOString(),
      read: false,
    };

    await addMessage(newMessage);

    // Update or create conversation
    if (conversationId) {
      await updateConversation(conversationId, {
        lastMessage: messageText.trim(),
        lastMessageTime: new Date().toISOString(),
        unreadCount: 0,
      });
    } else {
      await addConversation({
        id: `conv_${Date.now()}`,
        participantId: talent.id,
        participantName: talent.name,
        participantAvatar: talent.avatar,
        lastMessage: messageText.trim(),
        lastMessageTime: new Date().toISOString(),
        unreadCount: 0,
      });
    }

    setMessageText('');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Image source={{ uri: talent?.avatar }} style={styles.headerAvatar} />
          <View>
            <Text style={styles.headerName}>{talent?.name}</Text>
            <Text style={styles.headerCategory}>{talent?.category}</Text>
          </View>
        </View>
        <TouchableOpacity>
          <MoreVertical size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView 
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {conversationMessages.length === 0 ? (
          <View style={styles.emptyState}>
            <User size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Start a conversation with {talent?.name}</Text>
          </View>
        ) : (
          conversationMessages.map(message => {
            const isOwn = message.senderId === user?.id;
            return (
              <View
                key={message.id}
                style={[styles.messageRow, isOwn ? styles.ownMessage : styles.otherMessage]}
              >
                {!isOwn && (
                  <Image source={{ uri: message.senderAvatar }} style={styles.messageAvatar} />
                )}
                <View style={[styles.messageBubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
                  <Text style={[styles.messageText, isOwn ? styles.ownText : styles.otherText]}>
                    {message.content}
                  </Text>
                  <Text style={[styles.messageTime, isOwn ? styles.ownTime : styles.otherTime]}>
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          placeholderTextColor={Colors.textDark}
          value={messageText}
          onChangeText={setMessageText}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !messageText.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!messageText.trim()}
        >
          <Send size={20} color={Colors.background} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: Spacing.md,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: Spacing.sm,
  },
  headerName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  headerCategory: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: Spacing.lg,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  ownMessage: {
    justifyContent: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: Spacing.sm,
  },
  messageBubble: {
    maxWidth: '70%',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  ownBubble: {
    backgroundColor: Colors.primary,
  },
  otherBubble: {
    backgroundColor: Colors.elevated,
  },
  messageText: {
    fontSize: Typography.md,
    lineHeight: Typography.relaxed,
  },
  ownText: {
    color: Colors.background,
  },
  otherText: {
    color: Colors.text,
  },
  messageTime: {
    fontSize: Typography.xs,
    marginTop: Spacing.xs,
  },
  ownTime: {
    color: Colors.background + '80',
    textAlign: 'right',
  },
  otherTime: {
    color: Colors.textMuted,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: Typography.md,
    color: Colors.text,
    maxHeight: 100,
    marginRight: Spacing.sm,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});
