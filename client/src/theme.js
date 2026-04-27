
export const tokens = {
  grey: {
    100: "#d4d4d4",
    200: "#a9a9a9",
    300: "#7f7f7f",
    400: "#545454",
    500: "#292929",
    600: "#212121",
    700: "#191919",
    800: "#101010",
    900: "#080808"
  },
  primary: {
    // light green
    100: "#ccf4dd",
    200: "#99e9ba",
    300: "#66de98",
    400: "#33d375",
    500: "#00c853",
    600: "#00a042",
    700: "#007832",
    800: "#005021",
    900: "#002811"
  },
  secondary: {
    // yellow
    100: "#ffffcc",
    200: "#ffff99",
    300: "#ffff66",
    400: "#ffff33",
    500: "#ffff00",
    600: "#cccc00",
    700: "#999900",
    800: "#666600",
    900: "#333300"
  },
  tertiary: {
    // purple
    500: "#8884d8",
  },
  background: {
    light: "#ebebeb",
    main: "#212121",
  },
  red: {
    100: "#ffdadd",
    200: "#ffb5bc",
    300: "#ff919a",
    400: "#ff6c79",
    500: "#ff4757",
    600: "#cc3946",
    700: "#992b34",
    800: "#661c23",
    900: "#330e11"
  },
};

// mui theme settings
export const themeSettings = {
  palette: {
    primary: {
      ...tokens.primary,
      main: tokens.primary[500],
      light: tokens.primary[400],
      contrastText: tokens.background.light
    },
    secondary: {
      ...tokens.secondary,
      main: tokens.secondary[600],
      dark: tokens.secondary[700],
    },
    tertiary: {
      ...tokens.tertiary,
    },
    grey: {
      ...tokens.grey,
      main: tokens.grey[500],
    },
    background: {
      default: tokens.background.main,
      light: tokens.background.light,
      dark: tokens.background.main,
      paper: tokens.grey[500],
    },
    text: {
      primary: '#ffffff',
      grey: '#727272'
    },
    contrast: {
      primary: '#1A1A1A'
    },
    danger: {
      ...tokens.red,
      main: tokens.red[500]
    }
  },
  typography: {
    fontFamily: ["Inter", "sans-serif"].join(","),
    fontSize: 12,
    h1: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 32,
      fontWeight: 'bold'
    },
    h2: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 24,
      fontWeight: 'bold'
    },
    h3: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: 1
    },
    h4: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 14,
      fontWeight: 600,
      letterSpacing: 1
    },
    h5: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: 1
    },
    h6: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 10,
      color: tokens.grey[700],
    },
    p:{
      wordBreak: 'break-all',
      hyphens: 'auto'
    }
  },
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'white'
        }
      }
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          '&:before': {
            borderBottom: '1px solid white'
          }
        }
      }
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: 'white'
        }
      }
    },
    MuiTableSortLabel: {
      styleOverrides: {
        root: {
          '&:hover': {
            color: tokens.secondary[500]
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight:'bold',
          '&.Mui-disabled': {
            color: 'white'
          },
        }
      }
    }
  },
};