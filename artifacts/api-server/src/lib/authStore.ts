import { randomUUID } from "node:crypto";

interface StoreState {
  username: string;
  password: string;
  version: string;
}

let store: StoreState = {
  username: "desiboy",
  password: "meter@2026",
  version: "v1",
};

const validTokens = new Set<string>();

export const authStore = {
  getCredentials: (): StoreState => {
    return { ...store };
  },

  updateCredentials: (username: string, password: string): string => {
    const newVersion = "v-" + randomUUID().slice(0, 8);
    const cleanedUsername = username.trim();
    store = { username: cleanedUsername, password, version: newVersion };
    validTokens.clear();
    return newVersion;
  },

  generateAdminToken: (): string => {
    const token = randomUUID();
    validTokens.add(token);
    return token;
  },

  validateAdminToken: (token: string): boolean => {
    return validTokens.has(token);
  },
};
