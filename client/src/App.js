import './App.css';
import { themeSettings } from './theme';
import Dashboard from './Pages/Dashboard/Dashboard';
import Signup from './Pages/Signup/Signup';
import Login from './Pages/Login/Login';

import { useMemo } from 'react';
import { createTheme } from "@mui/material/styles"
import { CssBaseline, ThemeProvider } from "@mui/material"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PrivateRoute from './Components/PrivateRoute';
import GenerateEwaybill from './Pages/Ewaybill/GenerateEwaybill';
import Profile from './Pages/Profile/Profile';
import Customers from './Pages/Customers/Customers';
import Alert from './Components/Common/Alert';
import Products from './Pages/Products/Products';

function App() {
  const theme = useMemo(() => createTheme(themeSettings), [])
  
  return (
    <div className="App">
      <BrowserRouter>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Routes>

              {/* Protected routes */}
              <Route element={<PrivateRoute/>} >
                <Route path='/' exact element={<Dashboard />} />

                <Route path='/profile' exact element={<Profile />} />

                <Route path='/invoice/generate' exact element={<GenerateEwaybill />} />
                
                <Route path='/customers/*' exact element={<Customers />} />

                <Route path='/products' exact element={<Products />} />

              </Route>

              {/* unprotected routes */}
              <Route path='/signup' exact element={<Signup/>} />
              <Route path='/login' exact element={<Login/>} />
              
            </Routes>
        </ThemeProvider>
      </BrowserRouter>
      <Alert />
    </div>
  );
}

export default App;
