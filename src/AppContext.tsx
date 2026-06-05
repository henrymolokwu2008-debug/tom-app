import React, { createContext, useContext, useState } from "react";

import type { Post, Accounts } from "./assets/assets";

import { dummyPostsData, dummyAccountsData } from "./assets/assets";

interface AppContextType {
  posts: Post[];
  accounts: Accounts[];
  aiCredits: number;
  addPost: (post: Post) => void;
  decrementCredits: (amount?: number) => void;
  totalScheduled: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [posts, setPosts] = useState<Post[]>(dummyPostsData);
  const [accounts] = useState<Accounts[]>(dummyAccountsData);
  const [aiCredits, setAiCredits] = useState(185);

  const addPost = (post: Post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const decrementCredits = (amount = 1) => {
    setAiCredits((prev) => Math.max(0, prev - amount));
  };

  const totalScheduled = posts.filter((p) => p.status === "scheduled").length;

  return (
    <AppContext.Provider
      value={{
        posts,
        accounts,
        aiCredits,
        addPost,
        decrementCredits,
        totalScheduled,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
