'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  // Check if we are currently on the login or register page
  const isAuthPage = pathname === '/login' || pathname === '/register';

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">RBAC System</Link>
        <div className="space-x-4">
          {user ? (
            <>
              {user.role === 'Super Admin' && (
                <Link href="/users" className="text-blue-300 hover:text-blue-100 font-semibold mr-4">Manage Users</Link>
              )}
              <span className="text-gray-300">
                Welcome, {user.username} <span className="text-xs bg-gray-700 px-2 py-1 rounded ml-1">{user.role}</span>
              </span>
              <button onClick={logout} className="bg-red-600 px-3 py-1 rounded hover:bg-red-700">Logout</button>
            </>
          ) : !isAuthPage ? (
            <>
              <Link href="/login" className="hover:text-gray-300">Login</Link>
              <Link href="/register" className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700">Register</Link>
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
