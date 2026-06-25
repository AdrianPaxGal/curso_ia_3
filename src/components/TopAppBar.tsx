import { AppBar, Toolbar, Typography } from '@mui/material';

// TopAppBar presents the application name in the main header.
export function TopAppBar() {
  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography component="p" variant="h6" sx={{ fontWeight: 700 }}>
          Gestor de Tareas ICE
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
