import { Box, Container } from '@mui/material';
import type { ReactNode } from 'react';

type AppLayoutProps = {
  header: ReactNode;
  children: ReactNode;
};

// AppLayout defines the main visual structure for the single-screen app.
export function AppLayout({ header, children }: AppLayoutProps) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {header}
      <Container
        component="main"
        maxWidth="lg"
        sx={{
          py: { xs: 3, md: 5 },
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
