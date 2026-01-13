// app/components/MobileMenu.tsx
'use client';

import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{ label: string; href: string }>;
  onNavClick: (href: string) => void;
}

export default function MobileMenu({ isOpen, onClose, navItems, onNavClick }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    onNavClick(item.href);
                    onClose();
                  }}
                  className="block w-full text-left p-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors text-lg font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t">
            <button
              onClick={() => {
                onNavClick('#contact');
                onClose();
              }}
              className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition-colors font-medium mb-6"
            >
              Solicitar Orçamento
            </button>
            
            <div className="space-y-4 text-gray-600">
              <p className="font-medium">Contato Rápido</p>
              <div className="space-y-2">
                <p className="text-sm">📞 +258 84 75 93 054</p>
                <p className="text-sm">📧 servicelogistic@admlda.co.mz</p>
                <p className="text-sm">📍 Sofala, Moçambique</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}