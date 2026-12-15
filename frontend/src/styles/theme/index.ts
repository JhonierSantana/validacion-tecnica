import { alpha, createTheme } from '@mui/material/styles';

const FONT = "'Figtree Variable', system-ui, sans-serif";

/** Coffee-farm green, panela yellow and roasted-coffee ink. See DESIGN.md. */
export const theme = createTheme({
  palette: {
    primary: { main: '#1e5b45', dark: '#154232', contrastText: '#ffffff' },
    secondary: { main: '#f0b54a', dark: '#d99a2b', contrastText: '#2b211a' },
    background: { default: '#f6f7f2', paper: '#ffffff' },
    text: { primary: '#2b211a', secondary: '#5e554c' },
    divider: '#e1e2d8',
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: FONT,
    h1: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 },
    h2: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3 },
    h3: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.35 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        body: { caretColor: theme.palette.primary.main },
        '::selection': {
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,
        },
        ':focus-visible': {
          outline: `3px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
      }),
    },
    // Scroll lock pads the body by the scrollbar width, which leaves the green header short.
    MuiModal: { defaultProps: { disableScrollLock: true } },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderColor: theme.palette.divider,
          boxShadow: `0 1px 2px ${alpha(theme.palette.text.primary, 0.06)}, 0 6px 16px ${alpha(theme.palette.text.primary, 0.05)}`,
        }),
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 44 } },
    },
    MuiChip: { styleOverrides: { root: { height: 44, borderRadius: 22, fontWeight: 600 } } },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({ minHeight: 44, [theme.breakpoints.up('sm')]: { minHeight: 44 } }),
      },
    },
    MuiPaginationItem: { styleOverrides: { root: { minWidth: 44, height: 44 } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({ backgroundColor: theme.palette.background.paper }),
      },
    },
  },
});
