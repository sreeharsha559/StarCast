import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Talent,
  Recruiter,
  CastingCall,
  Application,
  Message,
  Conversation,
  Notification,
  AppState,
  Video,
} from '../data';
import {
  mockTalents,
  mockRecruiters,
  mockCastingCalls,
  mockApplications,
  mockMessages,
  mockConversations,
  mockNotifications,
  mockVideos,
} from '../data/mockData';

interface AppContextType extends AppState {
  addVideo: (video: Video) => Promise<void>;
  deleteVideo: (videoId: string) => Promise<void>;
  addCastingCall: (castingCall: CastingCall) => Promise<void>;
  updateCastingCall: (id: string, updates: Partial<CastingCall>) => Promise<void>;
  deleteCastingCall: (id: string) => Promise<void>;
  addApplication: (application: Application) => Promise<void>;
  updateApplication: (id: string, status: Application['status']) => Promise<void>;
  addMessage: (message: Message) => Promise<void>;
  addConversation: (conversation: Conversation) => Promise<void>;
  updateConversation: (id: string, updates: Partial<Conversation>) => Promise<void>;
  addNotification: (notification: Notification) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  toggleShortlist: (recruiterId: string, talentId: string) => Promise<void>;
  toggleSavedCasting: (talentId: string, castingCallId: string) => Promise<void>;
  updateTalentProfile: (talentId: string, updates: Partial<Talent>) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const APP_STORAGE_KEY = '@starcast_app_data';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [appState, setAppState] = useState<AppState>({
    talents: mockTalents,
    recruiters: mockRecruiters,
    castingCalls: mockCastingCalls,
    applications: mockApplications,
    messages: mockMessages,
    conversations: mockConversations,
    notifications: mockNotifications,
  });

  useEffect(() => {
    loadAppState();
  }, []);

  const loadAppState = async () => {
    try {
      const storedData = await AsyncStorage.getItem(APP_STORAGE_KEY);
      if (storedData) {
        const parsed = JSON.parse(storedData);
        setAppState(parsed);
      }
    } catch (error) {
      console.error('Error loading app state:', error);
    }
  };

  const saveAppState = async (newState: AppState) => {
    try {
      await AsyncStorage.setItem(APP_STORAGE_KEY, JSON.stringify(newState));
    } catch (error) {
      console.error('Error saving app state:', error);
    }
  };

  const addVideo = async (video: Video) => {
    const newTalents = appState.talents.map(talent => {
      if (talent.id === video.talentId) {
        return {
          ...talent,
          videos: [...talent.videos, video],
        };
      }
      return talent;
    });
    const newState = { ...appState, talents: newTalents };
    setAppState(newState);
    await saveAppState(newState);
  };

  const deleteVideo = async (videoId: string) => {
    const newTalents = appState.talents.map(talent => ({
      ...talent,
      videos: talent.videos.filter(v => v.id !== videoId),
    }));
    const newState = { ...appState, talents: newTalents };
    setAppState(newState);
    await saveAppState(newState);
  };

  const addCastingCall = async (castingCall: CastingCall) => {
    const newRecruiters = appState.recruiters.map(recruiter => {
      if (recruiter.id === castingCall.recruiterId) {
        return {
          ...recruiter,
          castingCalls: [...recruiter.castingCalls, castingCall],
        };
      }
      return recruiter;
    });
    const newState = {
      ...appState,
      recruiters: newRecruiters,
      castingCalls: [...appState.castingCalls, castingCall],
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const updateCastingCall = async (id: string, updates: Partial<CastingCall>) => {
    const newCastingCalls = appState.castingCalls.map(cc =>
      cc.id === id ? { ...cc, ...updates } : cc
    );
    const newRecruiters = appState.recruiters.map(recruiter => ({
      ...recruiter,
      castingCalls: recruiter.castingCalls.map(cc =>
        cc.id === id ? { ...cc, ...updates } : cc
      ),
    }));
    const newState = {
      ...appState,
      castingCalls: newCastingCalls,
      recruiters: newRecruiters,
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const deleteCastingCall = async (id: string) => {
    const newCastingCalls = appState.castingCalls.filter(cc => cc.id !== id);
    const newRecruiters = appState.recruiters.map(recruiter => ({
      ...recruiter,
      castingCalls: recruiter.castingCalls.filter(cc => cc.id !== id),
    }));
    const newState = {
      ...appState,
      castingCalls: newCastingCalls,
      recruiters: newRecruiters,
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const addApplication = async (application: Application) => {
    const newTalents = appState.talents.map(talent => {
      if (talent.id === application.talentId) {
        return {
          ...talent,
          applications: [...talent.applications, application],
        };
      }
      return talent;
    });
    const newCastingCalls = appState.castingCalls.map(cc => {
      if (cc.id === application.castingCallId) {
        return { ...cc, applicants: cc.applicants + 1 };
      }
      return cc;
    });
    const newState = {
      ...appState,
      talents: newTalents,
      castingCalls: newCastingCalls,
      applications: [...appState.applications, application],
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const updateApplication = async (id: string, status: Application['status']) => {
    const newApplications = appState.applications.map(app =>
      app.id === id ? { ...app, status, updatedAt: new Date().toISOString() } : app
    );
    const newTalents = appState.talents.map(talent => ({
      ...talent,
      applications: talent.applications.map(app =>
        app.id === id ? { ...app, status, updatedAt: new Date().toISOString() } : app
      ),
    }));
    const newState = {
      ...appState,
      applications: newApplications,
      talents: newTalents,
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const addMessage = async (message: Message) => {
    const newState = {
      ...appState,
      messages: [...appState.messages, message],
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const addConversation = async (conversation: Conversation) => {
    const existingIndex = appState.conversations.findIndex(
      c => c.participantId === conversation.participantId
    );
    let newConversations;
    if (existingIndex >= 0) {
      newConversations = appState.conversations.map((c, i) =>
        i === existingIndex ? conversation : c
      );
    } else {
      newConversations = [...appState.conversations, conversation];
    }
    const newState = { ...appState, conversations: newConversations };
    setAppState(newState);
    await saveAppState(newState);
  };

  const updateConversation = async (id: string, updates: Partial<Conversation>) => {
    const newConversations = appState.conversations.map(c =>
      c.id === id ? { ...c, ...updates } : c
    );
    const newState = { ...appState, conversations: newConversations };
    setAppState(newState);
    await saveAppState(newState);
  };

  const addNotification = async (notification: Notification) => {
    const newState = {
      ...appState,
      notifications: [notification, ...appState.notifications],
    };
    setAppState(newState);
    await saveAppState(newState);
  };

  const markNotificationRead = async (id: string) => {
    const newNotifications = appState.notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    );
    const newState = { ...appState, notifications: newNotifications };
    setAppState(newState);
    await saveAppState(newState);
  };

  const toggleShortlist = async (recruiterId: string, talentId: string) => {
    const newRecruiters = appState.recruiters.map(recruiter => {
      if (recruiter.id === recruiterId) {
        const isShortlisted = recruiter.shortlist.includes(talentId);
        return {
          ...recruiter,
          shortlist: isShortlisted
            ? recruiter.shortlist.filter(id => id !== talentId)
            : [...recruiter.shortlist, talentId],
        };
      }
      return recruiter;
    });
    const newState = { ...appState, recruiters: newRecruiters };
    setAppState(newState);
    await saveAppState(newState);
  };

  const toggleSavedCasting = async (talentId: string, castingCallId: string) => {
    const newTalents = appState.talents.map(talent => {
      if (talent.id === talentId) {
        const isSaved = talent.savedCastingCalls.includes(castingCallId);
        return {
          ...talent,
          savedCastingCalls: isSaved
            ? talent.savedCastingCalls.filter(id => id !== castingCallId)
            : [...talent.savedCastingCalls, castingCallId],
        };
      }
      return talent;
    });
    const newState = { ...appState, talents: newTalents };
    setAppState(newState);
    await saveAppState(newState);
  };

  const updateTalentProfile = async (talentId: string, updates: Partial<Talent>) => {
    const newTalents = appState.talents.map(talent =>
      talent.id === talentId ? { ...talent, ...updates } : talent
    );
    const newState = { ...appState, talents: newTalents };
    setAppState(newState);
    await saveAppState(newState);
  };

  return (
    <AppContext.Provider
      value={{
        ...appState,
        addVideo,
        deleteVideo,
        addCastingCall,
        updateCastingCall,
        deleteCastingCall,
        addApplication,
        updateApplication,
        addMessage,
        addConversation,
        updateConversation,
        addNotification,
        markNotificationRead,
        toggleShortlist,
        toggleSavedCasting,
        updateTalentProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
