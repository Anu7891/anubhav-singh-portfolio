import { configureStore } from "@reduxjs/toolkit";
import ui from "./uiSlice";
import chat from "./chatSlice";

/** A fresh store per browser session (App Router: never share one store across requests). */
export const makeStore = () => configureStore({ reducer: { ui, chat } });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
