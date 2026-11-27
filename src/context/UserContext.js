// Section 7.C : Context API, gestion utilisateur globale
import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [balance, setBalance] = useState(100000);

  return (
    <UserContext.Provider value={{ balance, setBalance }}>
      {children}
    </UserContext.Provider>
  );
};

