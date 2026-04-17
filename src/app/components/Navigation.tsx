import { useState } from "react";
import { ChevronDown, LayoutDashboard, Package, BarChart3, Settings, Users, FileText, Bell, HelpCircle } from "lucide-react";

interface SubMenuItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface MenuItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  subItems?: SubMenuItem[];
}

const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    href: "#",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    label: "Inventar",
    icon: <Package className="w-4 h-4" />,
    subItems: [
      { label: "Alle Produkte", href: "#produkte" },
      { label: "Kategorien", href: "#kategorien" },
      { label: "Niedriger Bestand", href: "#bestand" },
      { label: "Neue Lieferung", href: "#lieferung" },
    ],
  },
  {
    label: "Berichte",
    icon: <BarChart3 className="w-4 h-4" />,
    subItems: [
      { label: "Statistiken", href: "#statistiken" },
      { label: "Verlauf", href: "#verlauf" },
      { label: "Export", href: "#export" },
    ],
  },
  {
    label: "Verwaltung",
    icon: <Settings className="w-4 h-4" />,
    subItems: [
      { label: "Benutzer", href: "#benutzer" },
      { label: "Einstellungen", href: "#einstellungen" },
      { label: "Lagerorte", href: "#lagerorte" },
    ],
  },
];

export function Navigation() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (label: string) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  return (
    <nav className="relative">
      <ul className="flex items-center gap-1">
        {menuItems.map((item) => (
          <li key={item.label} className="relative">
            {item.subItems ? (
              <div>
                <button
                  onClick={() => toggleMenu(item.label)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-primary-foreground/10 transition-colors"
                  style={{ borderRadius: 'var(--radius)' }}
                >
                  {item.icon}
                  <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
                    {item.label}
                  </span>
                  <ChevronDown 
                    className={`w-3.5 h-3.5 transition-transform ${openMenu === item.label ? 'rotate-180' : ''}`} 
                  />
                </button>
                
                {openMenu === item.label && (
                  <>
                    {/* Backdrop */}
                    <div 
                      className="fixed inset-0 z-10"
                      onClick={() => setOpenMenu(null)}
                    />
                    
                    {/* Dropdown */}
                    <div
                      className="absolute top-full left-0 mt-1 bg-card border border-border shadow-lg overflow-hidden z-20"
                      style={{
                        borderRadius: 'var(--radius)',
                        minWidth: '200px',
                        clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)'
                      }}
                    >
                      {/* Thin gradient border on left */}
                      <div 
                        className="absolute left-0 top-0 bottom-0 w-0.5"
                        style={{
                          background: 'linear-gradient(to bottom, var(--primary), var(--secondary))',
                        }}
                      />
                      
                      <ul className="py-1">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.label}>
                            <a
                              href={subItem.href}
                              className="block px-4 py-2 hover:bg-accent transition-colors"
                              style={{ fontSize: 'var(--text-sm)' }}
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <a
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 hover:bg-primary-foreground/10 transition-colors"
                style={{ borderRadius: 'var(--radius)' }}
              >
                {item.icon}
                <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
                  {item.label}
                </span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
