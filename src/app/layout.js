import {  Inter } from "next/font/google";
import LenisProvider from '@/components/LenisProvider';

import './globals.css'




const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});


// export const metadata = {
//   metadataBase: new URL("https://skyworldstar.com"),

//   title: "SkyWorld Travel & Tourism | UAE Visa, Tours & Travel Services",

//   description:
//     "SkyWorld Travel & Tourism provides UAE visa services, holiday packages, flight bookings, hotel reservations, and customized travel solutions across the UAE and worldwide.",

//   openGraph: {
//     title: "SkyWorld Travel & Tourism",
//     description:
//       "Explore UAE and worldwide destinations with SkyWorld Travel & Tourism.",
//     url: "https://skyworldstar.com",
//     siteName: "SkyWorld Travel & Tourism",
//     images: [
//       {
//         url: "/autographIMg.png",
//         width: 1200,
//         height: 630,
//       },
//     ],
//   },

//   icons: {
//     icon: "/browserIcon.png",
//   },
// };

export const metadata = {
  metadataBase: new URL("https://skyworldstar.com"),

  title: {
    default: "SkyWorld Travel & Tourism",
    template: "%s | SkyWorld Travel & Tourism",
  },

  description:
    "SkyWorld Travel & Tourism provides UAE visa services, holiday packages, flight bookings, hotel reservations, and customized travel solutions across the UAE and worldwide.",

  keywords: [
    "UAE Visa",
    "Dubai Tour Packages",
    "Travel Agency UAE",
    "Holiday Packages",
    "Flight Booking",
    "Tourism UAE"
  ],

icons: {
  icon: [
    { url: "/browserIcon.png", sizes: "32x32", type: "image/png" },
    { url: "/browserIcon.png", sizes: "48x48", type: "image/png" },
    { url: "/browserIcon.png", sizes: "192x192", type: "image/png" },
  ],
  shortcut: "/browserIcon.png",
  apple: "/browserIcon.png",
},

  openGraph: {
    title: "SkyWorld Travel & Tourism",
    description:
      "Explore UAE and worldwide destinations with SkyWorld Travel & Tourism.",
    url: "https://skyworldstar.com",
    siteName: "SkyWorld Travel & Tourism",
    images: [
      {
        url: "/autographIMg.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body 
      className={inter.variable}
      
      // className={ `${inter.variable}`}
      >

         <LenisProvider>

        {children}
         </LenisProvider>
      </body>
    </html>
  );
}



