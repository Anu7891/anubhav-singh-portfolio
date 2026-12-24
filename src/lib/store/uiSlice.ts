import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/** Which overlays are open. One place, so any component can open or close them. */
export type UIState = {
  chatOpen: boolean;
  paletteOpen: boolean;
  schedulerOpen: boolean;
  inspecting: boolean;
};

const initialState: UIState = { chatOpen: false, paletteOpen: false, schedulerOpen: false, inspecting: false };

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openChat: (s) => void (s.chatOpen = true),
    closeChat: (s) => void (s.chatOpen = false),
    toggleChat: (s) => void (s.chatOpen = !s.chatOpen),
    openPalette: (s) => void (s.paletteOpen = true),
    closePalette: (s) => void (s.paletteOpen = false),
    togglePalette: (s) => void (s.paletteOpen = !s.paletteOpen),
    openScheduler: (s) => void (s.schedulerOpen = true),
    closeScheduler: (s) => void (s.schedulerOpen = false),
    setInspecting: (s, a: PayloadAction<boolean>) => void (s.inspecting = a.payload),
  },
});

export const {
  openChat, closeChat, toggleChat,
  openPalette, closePalette, togglePalette,
  openScheduler, closeScheduler,
  setInspecting,
} = uiSlice.actions;
export default uiSlice.reducer;
