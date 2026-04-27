import { Menu, MenuItem, Sidebar, SubMenu } from 'react-pro-sidebar'
import React from 'react'
import { Box } from '@mui/material'
import { useTheme } from '@emotion/react'
import StyledLogo from './StyledLogo';
import { useDispatch } from 'react-redux';
import { logout } from '../Redux/Reducers/authReducer';
import callApi from '../Helper/callApi';
import { Link, useLocation } from 'react-router-dom'
import { sidebarFields } from '../Constants/Fields/sidebarFields';

function SidebarComp() {
  const theme = useTheme()
  const dispatch = useDispatch();
  const location = useLocation();


  const menuStyle = {
    icon: {
      color: theme.palette.primary.main
    },
    button: ({ level, active, disabled }) => {
      return {
        color: level === 0 ? active ? 'white' : theme.palette.grey[200] : theme.palette.primary.main,
        fontWeight: active ? 'bold' : 'normal',
        textAlign: 'left',
        '&:hover': {
          backgroundColor: 'transparent',
          fontWeight:'bold',
        },
      };
    },
    subMenuContent: () => ({
      backgroundColor: theme.palette.grey[500],
      button:({active})=>{
        return {
          fontWeight: active ? 'bold' : 'normal',
        }
      }
    }),
  }

  const handleLogOut = async () => {
    try{
      await callApi('auth/logout')
      dispatch(logout());
    }catch(err){
      console.log(err);
    }
  }

  return (
    <Box sx={{height:'100%', display:'flex'}}>
      <Sidebar backgroundColor={theme.palette.grey.main} rootStyles={{border:'none'}} breakPoint='sm' >
        <StyledLogo />
        <Menu menuItemStyles={menuStyle}>
          {sidebarFields.map((menu, index)=>(
            menu.submenu ? 
            <SubMenu key={index} defaultOpen={location.pathname.includes(menu.path)} active={location.pathname.includes(menu.path)} icon={<menu.Icon />} label={menu.label}>
              {menu.submenu.map((submenu, index)=>(
                <MenuItem key={index} active={location.pathname === menu.path+submenu.path} component={<Link to={menu.path+submenu.path} />}>{submenu.label}</MenuItem>
              ))}
            </SubMenu>
            :
            menu.label === 'Logout' ?
            <MenuItem key={index} active={location.pathname === menu.path} onClick={handleLogOut} icon={<menu.Icon />} >{menu.label}</MenuItem>
            :
            <MenuItem key={index} active={location.pathname === menu.path} component={<Link to={menu.path}/>} icon={<menu.Icon />} >{menu.label}</MenuItem>
          ))}
        </Menu>
      </Sidebar>
    </Box>
  )
  
}



export default SidebarComp