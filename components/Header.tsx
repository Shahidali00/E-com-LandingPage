'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Search, User, Heart, ShoppingCart, ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import LocationIcon from './icons/LocationIcon';
import PhoneIcon from './icons/PhoneIcon';
import MailIcon from './icons/MailIcon';
const siteConfig = {
  contact: {
    address: "1487 Rocky Horse, New York City",
    phone: "+123-(445-66-999)",
    email: "info@gmail.com"
  },
  social: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    pinterest: "https://pinterest.com",
    instagram: "https://instagram.com"
  },
  navigation: [
    { label: "HOME", href: "/", hasDropdown: true },
    { label: "SHOP", href: "/shop", hasDropdown: true },
    { label: "PAGES", href: "/pages", hasDropdown: true },
    { label: "FEATURES", href: "/features", hasDropdown: true },
    { label: "BLOGS", href: "/blogs", hasDropdown: true },
    { label: "CONTACT", href: "/contact", hasDropdown: false }
  ]
};

export function Header() {
  const config = siteConfig;
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="absolute left-0 right-0 top-0 z-50">
        <div className="hidden bg-primary py-3 md:block md:py-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-between gap-2 text-xs text-white md:flex-row md:text-sm">
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-6">
                <div className="flex items-center gap-2">
                  <LocationIcon width={14} height={14} color="white" />
                  <span className="hidden lg:inline">{config.contact.address}</span>
                  <span className="lg:hidden">New York City</span>
                </div>
                <span className="hidden md:inline">/</span>
                <div className="flex items-center gap-2">
                  <PhoneIcon width={14} height={14} color="white" />
                  <span>{config.contact.phone}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-6">
                <div className="flex items-center gap-2">
                  <MailIcon width={16} height={16} color="white" />
                  <span>{config.contact.email}</span>
                </div>
                <span className="hidden md:inline">/</span>
                <div className="flex gap-2 md:gap-3">
                  <Link href={config.social.facebook} className="hover:opacity-80">
                    <span className="sr-only">Facebook</span>
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="md:h-5 md:w-5">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Link>
                  <Link href={config.social.twitter} className="hover:opacity-80">
                    <span className="sr-only">X</span>
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="md:h-5 md:w-5">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </Link>
                  <Link href={config.social.pinterest} className="hover:opacity-80">
                    <span className="sr-only">Pinterest</span>
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="md:h-5 md:w-5">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
                    </svg>
                  </Link>
                  <Link href={config.social.instagram} className="hover:opacity-80">
                    <span className="sr-only">Instagram</span>
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="md:h-5 md:w-5">
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/95 py-3 backdrop-blur-sm md:bg-transparent md:py-4">
          <div className="container mx-auto flex items-center justify-between px-4">
            <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold">
              <Image
                src="/images/brand-logo.png"
                alt="Logo"
                width={100}
                height={100}
                className="object-contain"
                style={{ backgroundColor: 'transparent' }}
              />
            </div>
          </Link>

            <nav className="hidden items-center gap-4 lg:flex lg:gap-8">
              {config.navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1 text-xs font-medium text-dark transition-colors hover:text-primary lg:text-sm"
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="h-3 w-3" />}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 md:gap-4 lg:gap-6">
              <button className="hidden transition-colors hover:text-primary md:block" aria-label="Search">
                <Search className="h-4 w-4 md:h-5 md:w-5" />
              </button>
              <button className="hidden transition-colors hover:text-primary sm:block" aria-label="Account">
                <User className="h-4 w-4 md:h-5 md:w-5" />
              </button>
              <button className="relative transition-colors hover:text-primary" aria-label="Wishlist">
                <Heart className="h-4 w-4 md:h-5 md:w-5" />
                <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-dark text-[8px] text-white md:h-4 md:w-4 md:text-[10px]">
                  0
                </span>
              </button>
              <button className="relative transition-colors hover:text-primary" aria-label="Shopping cart">
                <ShoppingCart className="h-4 w-4 md:h-5 md:w-5" />
                <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-dark text-[8px] text-white md:h-4 md:w-4 md:text-[10px]">
                  0
                </span>
              </button>

              <button
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-white shadow-2xl lg:hidden">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b p-4">
                <h2 className="text-lg font-semibold text-dark">Menu</h2>
                <button
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-2 transition-colors hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4">
                <div className="space-y-1">
                  {config.navigation.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-dark transition-colors hover:bg-gray-100 hover:text-primary"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span>{item.label}</span>
                      {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 space-y-2 border-t pt-4">
                  <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-dark transition-colors hover:bg-gray-100">
                    <Search className="h-4 w-4" />
                    <span>Search</span>
                  </button>
                  <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-dark transition-colors hover:bg-gray-100">
                    <User className="h-4 w-4" />
                    <span>My Account</span>
                  </button>
                </div>
              </nav>

              <div className="border-t bg-gray-50 p-4">
                <div className="space-y-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <PhoneIcon width={14} height={14} color="#4b4b4b" />
                    <span>{config.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MailIcon width={14} height={14} color="#4b4b4b" />
                    <span>{config.contact.email}</span>
                  </div>
                  <div className="flex gap-3 pt-2">
                    {[
                      { href: config.social.facebook, label: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                      { href: config.social.twitter, label: 'X', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                      { href: config.social.instagram, label: 'Instagram', path: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z' }
                    ].map((social) => (
                      <Link key={social.label} href={social.href} className="text-gray-600 transition-colors hover:text-primary">
                        <span className="sr-only">{social.label}</span>
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                          <path d={social.path} />
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}









