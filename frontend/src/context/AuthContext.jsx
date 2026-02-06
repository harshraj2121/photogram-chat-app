import { createContext, useContext, useState } from "react";

// 1. Context Create kiya
export const AuthContext = createContext();

// 2. Custom Hook taaki aasani se use kar sakein
export const useAuthContext = () => {
	return useContext(AuthContext);
};

// 3. Provider Component (Jo poore app ko wrap karega)
export const AuthContextProvider = ({ children }) => {
	// State: Shuruwat me check karo ki LocalStorage me user hai ya nahi
	// Taaki refresh karne par user logout na ho jaye
	const [authUser, setAuthUser] = useState(JSON.parse(localStorage.getItem("user-info")) || null);

	return (
		<AuthContext.Provider value={{ authUser, setAuthUser }}>
			{children}
		</AuthContext.Provider>
	);
};