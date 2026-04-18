import { Package, TrendingUp, AlertTriangle, Boxes } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  bgColor: string;
}

function StatCard({ title, value, icon, trend, bgColor }: StatCardProps) {
  // Use orange background for warning stats (low stock), green for others
  const isWarning = title === "Niedriger Bestand";
  
  return (
    <div
      className={`${bgColor} p-4 border border-border relative overflow-hidden`}
      style={{
        borderRadius: 'var(--radius)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.04)',
        clipPath: 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)'
      }}
    >
      {/* Border on top-left diagonal cut */}
      <svg
        className="absolute top-0 left-0"
        width="16"
        height="16"
        style={{ pointerEvents: 'none' }}
      >
        <line
          x1="0"
          y1="16"
          x2="16"
          y2="0"
          stroke="var(--border)"
          strokeWidth="1"
        />
      </svg>

      {/* Border on bottom-right diagonal cut */}
      <svg
        className="absolute bottom-0 right-0"
        width="16"
        height="16"
        style={{ pointerEvents: 'none' }}
      >
        <line
          x1="0"
          y1="16"
          x2="16"
          y2="0"
          stroke="var(--border)"
          strokeWidth="1"
        />
      </svg>

      {/* Diagonal accent in bottom-right corner */}
      <div
        className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
        style={{
          background: isWarning ? 'var(--secondary)' : 'var(--primary)',
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)'
        }}
      />
      
      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1 min-w-0">
          <p className="text-muted-foreground mb-1" style={{ fontSize: 'var(--text-sm)' }}>
            {title}
          </p>
          <p className="font-semibold mb-1" style={{ fontSize: 'var(--text-2xl)' }}>
            {value}
          </p>
          {trend && (
            <p className="text-muted-foreground" style={{ fontSize: 'var(--text-xs)' }}>
              {trend}
            </p>
          )}
        </div>
        <div className="ml-3 flex-shrink-0">
          {icon}
        </div>
      </div>
    </div>
  );
}

export function InventoryStats() {
  const stats = [
    {
      title: "Gesamtprodukte",
      value: 1247,
      icon: <Package className="w-6 h-6 text-primary" />,
      trend: "+12% vs. letzter Monat",
      bgColor: "bg-card"
    },
    {
      title: "Niedriger Bestand",
      value: 23,
      icon: <AlertTriangle className="w-6 h-6 text-secondary" />,
      trend: "Nachbestellung nötig",
      bgColor: "bg-card"
    },
    {
      title: "Kategorien",
      value: 8,
      icon: <Boxes className="w-6 h-6 text-primary" />,
      trend: "Aktive Kategorien",
      bgColor: "bg-card"
    },
    {
      title: "Gesamtwert",
      value: "€127.450",
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      trend: "+8% vs. letzter Monat",
      bgColor: "bg-card"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}