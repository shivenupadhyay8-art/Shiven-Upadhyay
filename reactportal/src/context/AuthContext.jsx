import { createContext, useState } from "react";

export const AuthContext = createContext();   // ✅ DO NOT TOUCH

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async () => {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    const userData = data.results[0];

    setUser({
      name: userData.name.first,
      email: userData.email,
      avatar: userData.picture.medium,
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
