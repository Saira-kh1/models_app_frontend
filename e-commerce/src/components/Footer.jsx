export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center py-3 mt-6 border-t">
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} E-Commerce Admin Dashboard
      </p>
    </footer>
  );
}
