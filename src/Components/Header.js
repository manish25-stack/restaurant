import React, { useState } from "react";
import Box from "@mui/material/Box";
import { AppBar, Divider, Drawer, IconButton, Toolbar, Typography } from "@mui/material";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import {  NavLink} from "react-router-dom";
import { styled } from "@mui/material";
import "./HeaderStyles.css";
import MenuIcon from "@mui/icons-material/Menu";

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));
const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  //handle menu
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };
  //menu drawer
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography color={"goldenrod"} varient="h6" sx={{flexGrow:1, my:2}}>
        <FastfoodIcon />
        My Resturant
      </Typography>
        <Divider/>
      <ul className="mobile-navigation">
        <li>
          < NavLink activeClassName="active" to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink activeClassName="active" to={"/menu"}>Menu</NavLink>
        </li>

        <li>
          <NavLink activeClassName="active" to={"/About"}>About</NavLink>
        </li>
        <li>
          <NavLink activeClassName="active" to={"/Contact"}>Contact</NavLink>
        </li>
      </ul>
    </Box>
  );
  return (
    <><Box>
      <StyledAppBar sx={{ bgcolor: "black" }}>
        <StyledToolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            sx={{ mr: 2, display: { sm: "none" } }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
          <Typography color={"goldenrod"} varient="h6">
            <FastfoodIcon />
            My Resturant
          </Typography>

          <box sx={{ display: { xs: "none", sm: "block" } }}>
            <ul className="navigation-menu">
              <li>
                <NavLink  activeClassName="active" to={"/"}>Home</NavLink>
              </li>
              <li>
                <NavLink  activeClassName="active" to={"/menu"}>Menu</NavLink>
              </li>

              <li>
                <NavLink  activeClassName="active" to={"/About"}>About</NavLink>
              </li>
              <li>
                <NavLink  activeClassName="active" to={"/Contact"}>Contact</NavLink>
              </li>
            </ul>
          </box>
        </StyledToolbar>
      </StyledAppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          sx={{ display: { xs: "block", sm: "none" }, "& .MuiDrawer-paper":{boxSizing:'border-box',width:"240px",} }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Box></Box>
      <StyledToolbar/>
      </Box>


    </>
  );
};

export default Header;
