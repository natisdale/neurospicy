import { createContext, useContext } from 'react';

export type MenuState = { open: boolean; toggle: () => void; close: () => void };

export const MenuContext = createContext<MenuState>({ open: false, toggle: () => {}, close: () => {} });

export const useMenu = () => useContext(MenuContext);
