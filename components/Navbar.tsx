import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 right-0 z-50 px-6 py-4">
        <div className="w-full flex justify-end">
      <ul className="flex space-x-6 text-white">
        <li><a href="#home" className="hover:text-gray-400">Home</a></li>
        <li><a href="#about" className="hover:text-gray-400">About</a></li>
        <li><a href="#contact" className="hover:text-gray-400">Contact Us</a></li>
      </ul>
      </div>
    </nav>
  );
}




// import React from "react";

// export default function Navbar() {
//   return (
//     <nav className="w-full">
//       <div className="w-full flex justify-end">
//         <ul className="flex space-x-6 text-white">
//           <li><a href="#home" className="hover:text-gray-400">Home</a></li>
//           <li><a href="#about" className="hover:text-gray-400">About</a></li>
//           <li><a href="#contact" className="hover:text-gray-400">Contact Us</a></li>
//         </ul>
//       </div>
//     </nav>
//   );
// }
