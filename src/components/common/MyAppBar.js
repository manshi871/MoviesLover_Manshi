import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { ThemeProvider } from "@mui/material";
import IconButton from '@mui/material/IconButton';
import { theme, DarkTheme, darkTheme } from '@/styles/mui/theme'
import { DarkMode } from "@mui/icons-material";
import { useState } from "react";

export default function Home() {
   const [visible, setVisible] = useState(false);
    const [currenttheme, setcurrenttheme] = useState("dark");

  return (
    <>
      <ThemeProvider theme={currenttheme == "dark" ? darkTheme : theme}>
        <Box>
          <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
              <Toolbar>
                <IconButton
                  size="large"
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  sx={{ mr: 2 }}
                >
                  <MenuIcon />
                </IconButton>
                <Typography variant="h6" component="Box" sx={{ flexGrow: 1 }}>
                  News
                </Typography>
                <IconButton
              
                  size="large"
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  sx={{ mr: 2 }}
                  onClick = {() =>
                    setcurrenttheme(currenttheme === "dark" ? "light": "dark")
                  }
                  >
                    <DarkMode></DarkMode>
                  </IconButton>
                <Link href="/blog">
                  <Button color="inherit">Blog</Button>
                </Link>
                <Button color="inherit">Login</Button>
              </Toolbar>
            </AppBar>
          </Box>
        </Box>
      </ThemeProvider>
    </>
  );
}
