// theme.js

import { Colors } from "./Colors";



// themes.js
// import { Colors } from './theme';

export const lightTheme = {
  dark: false,
  colors: {
    primary: Colors.primaryLight,
    background: Colors.backgroundLight,
    card: Colors.cardLight,
    text: Colors.textPrimaryLight,
    border: Colors.borderLight,
    notification: Colors.warningLight,
  },
};

export const darkTheme = {
  dark: true,
  colors: {
    primary: Colors.primaryDark,
    background: Colors.backgroundDark,
    card: Colors.cardDark,
    text: Colors.textPrimaryDark,
    border: Colors.borderDark,
    notification: Colors.warningDark,
  },
};
