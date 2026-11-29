import { useTheme } from '@mui/material/styles';

/** Renders the primary color and mode of the MUI theme React sees. */
export function ThemeProbeView() {
  const theme = useTheme();
  return (
    <output data-testid="theme">
      {theme.palette.primary.main}|{theme.palette.mode}
    </output>
  );
}
