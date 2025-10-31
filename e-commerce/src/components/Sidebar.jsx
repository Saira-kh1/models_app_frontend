import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: "Dashboard Home", path: "/" },
    { name: "Users", path: "/users" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },
    { name: "Orders", path: "/orders" },
    { name: "Order Items", path: "/order-items" },
    { name: "Cart", path: "/cart" },
  ];

  return (
    <aside className="w-64 bg-gray-100 min-h-screen p-4 shadow-md">
      <h2 className="text-lg font-bold mb-6">Admin Menu</h2>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`block px-3 py-2 rounded-md hover:bg-blue-200 ${
                location.pathname === link.path ? "bg-blue-500 text-white" : ""
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
