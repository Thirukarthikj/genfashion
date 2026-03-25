'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Package, Heart, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type Tab = 'profile' | 'orders' | 'wishlist' | 'settings';

export default function AccountPage() {
  const router = useRouter();
  const { state, logout } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>('profile');

  // Redirect if not logged in
  if (!state.user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <User size={64} className="mx-auto mb-6 text-muted-foreground" />
          <h1 className="text-2xl font-semibold mb-2">Sign in to view your account</h1>
          <p className="text-muted-foreground mb-8">
            Access your profile, orders, and wishlist.
          </p>
          <Button asChild size="lg">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const tabs = [
    { id: 'profile' as Tab, label: 'Profile', icon: User },
    { id: 'orders' as Tab, label: 'Orders', icon: Package },
    { id: 'wishlist' as Tab, label: 'Wishlist', icon: Heart },
    { id: 'settings' as Tab, label: 'Settings', icon: Settings },
  ];

  // Mock orders data
  const orders = [
    { id: 'LX12345678', date: '2024-01-15', total: 249.99, status: 'Delivered', items: 3 },
    { id: 'LX12345679', date: '2024-01-10', total: 89.99, status: 'Shipped', items: 1 },
    { id: 'LX12345680', date: '2024-01-05', total: 399.99, status: 'Processing', items: 4 },
  ];

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Page Header */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl lg:text-3xl font-semibold">My Account</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {state.user.name}!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <nav className="bg-card border border-border rounded-lg overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center justify-between w-full px-4 py-3 text-left transition-colors',
                    activeTab === tab.id
                      ? 'bg-secondary text-foreground'
                      : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <tab.icon size={18} />
                    {tab.label}
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 text-left text-destructive hover:bg-destructive/10 transition-colors border-t border-border"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <div className="bg-card border border-border rounded-lg p-6">
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Profile Information</h2>
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" defaultValue={state.user.name.split(' ')[0]} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" defaultValue={state.user.name.split(' ')[1] || ''} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={state.user.email} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                    </div>
                    <Button type="submit">Save Changes</Button>
                  </form>
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Order History</h2>
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-secondary rounded-lg gap-4"
                        >
                          <div>
                            <p className="font-medium">Order #{order.id}</p>
                            <p className="text-sm text-muted-foreground">
                              {order.items} items | ${order.total.toFixed(2)}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Placed on {new Date(order.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={cn(
                                'text-xs font-medium px-2 py-1 rounded',
                                order.status === 'Delivered'
                                  ? 'bg-green-100 text-green-700'
                                  : order.status === 'Shipped'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              )}
                            >
                              {order.status}
                            </span>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Package size={48} className="mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-medium mb-2">No orders yet</h3>
                      <p className="text-sm text-muted-foreground mb-6">
                        Start shopping to see your orders here.
                      </p>
                      <Button asChild>
                        <Link href="/shop">Start Shopping</Link>
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">My Wishlist</h2>
                  {state.wishlist.length > 0 ? (
                    <div className="space-y-4">
                      {state.wishlist.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center gap-4 p-4 bg-secondary rounded-lg"
                        >
                          <div className="w-16 h-20 bg-muted rounded-md"></div>
                          <div className="flex-1">
                            <p className="font-medium">{item.product.name}</p>
                            <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                          </div>
                          <Button asChild size="sm">
                            <Link href={`/product/${item.product.id}`}>View</Link>
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Heart size={48} className="mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-medium mb-2">Your wishlist is empty</h3>
                      <p className="text-sm text-muted-foreground mb-6">
                        Save items you love by clicking the heart icon.
                      </p>
                      <Button asChild>
                        <Link href="/shop">Browse Products</Link>
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Account Settings</h2>
                  <div className="space-y-6">
                    <div className="p-4 bg-secondary rounded-lg">
                      <h3 className="font-medium mb-2">Change Password</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Update your password to keep your account secure.
                      </p>
                      <Button variant="outline">Change Password</Button>
                    </div>

                    <div className="p-4 bg-secondary rounded-lg">
                      <h3 className="font-medium mb-2">Email Notifications</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Manage your email preferences and subscriptions.
                      </p>
                      <Button variant="outline">Manage Notifications</Button>
                    </div>

                    <div className="p-4 bg-secondary rounded-lg border border-destructive/20">
                      <h3 className="font-medium mb-2 text-destructive">Delete Account</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your account and all associated data.
                      </p>
                      <Button variant="destructive">Delete Account</Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
