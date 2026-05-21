import "./globals.css";
import Providers from "./provider";
import { Toaster } from "react-hot-toast";
export const metadata = { 
  title: "Nexora" ,
  
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Providers>
          {children}
          <Toaster position="top-right" reverseOrder={false}/>
        </Providers>
      </body>
    </html>
  );
}