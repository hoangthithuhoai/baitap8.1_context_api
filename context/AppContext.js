// AppContext.js
import { createContext, useState } from 'react';

// Khởi tạo Context
export const AppContext = createContext();

// Tạo Provider để bọc ngoài cùng ứng dụng
export const AppProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mặc định chưa đăng nhập

  return (
    <AppContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {children}
    </AppContext.Provider>
  );
};