import { ArrowUpCircle, ArrowDownCircle, Edit, Trash2, Activity } from "lucide-react";

interface Activity {
  id: number;
  type: 'add' | 'remove' | 'edit' | 'delete';
  product: string;
  quantity?: number;
  timestamp: string;
  user: string;
}

const activities: Activity[] = [
  { id: 1, type: 'add', product: 'Laptop Dell XPS 15', quantity: 15, timestamp: '23.03.2026 14:32', user: 'M. Schmidt' },
  { id: 2, type: 'remove', product: 'Bürostuhl Ergonomic Pro', quantity: 3, timestamp: '23.03.2026 13:15', user: 'A. Müller' },
  { id: 3, type: 'edit', product: 'Drucker HP LaserJet', timestamp: '23.03.2026 11:45', user: 'S. Weber' },
  { id: 4, type: 'add', product: 'Monitor 27 Zoll 4K', quantity: 20, timestamp: '23.03.2026 10:22', user: 'M. Schmidt' },
  { id: 5, type: 'delete', product: 'Alte Maus Model X', timestamp: '23.03.2026 09:18', user: 'K. Fischer' },
  { id: 6, type: 'remove', product: 'Tastatur Mechanisch', quantity: 5, timestamp: '22.03.2026 16:50', user: 'A. Müller' },
];

function ActivityIcon({ type }: { type: Activity['type'] }) {
  switch (type) {
    case 'add':
      return <ArrowUpCircle className="w-5 h-5 text-primary" />;
    case 'remove':
      return <ArrowDownCircle className="w-5 h-5 text-secondary" />;
    case 'edit':
      return <Edit className="w-5 h-5 text-primary" />;
    case 'delete':
      return <Trash2 className="w-5 h-5 text-destructive" />;
  }
}

function getActivityText(activity: Activity): string {
  switch (activity.type) {
    case 'add':
      return `${activity.quantity} Stück hinzugefügt`;
    case 'remove':
      return `${activity.quantity} Stück entnommen`;
    case 'edit':
      return 'Bearbeitet';
    case 'delete':
      return 'Gelöscht';
  }
}

export function RecentActivity() {
  return (
    <div
      className="bg-card shadow-sm p-4 relative overflow-hidden"
      style={{
        borderRadius: 'var(--radius)',
        boxShadow: '0 1px 3px 0 rgba(16, 185, 129, 0.2), 0 10px 15px -3px rgba(16, 185, 129, 0.05), inset 0 0 0 2px rgba(16, 185, 129, 0.15)',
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
      <div className="flex items-center gap-3 mb-4">
        <div 
          className="p-2 flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
            borderRadius: 'var(--radius)',
            boxShadow: '0 4px 6px -1px rgba(249, 115, 22, 0.3)'
          }}
        >
          <Activity className="w-5 h-5 text-white" />
        </div>
        <h2 className="break-words">Letzte Aktivitäten</h2>
      </div>

      <div className="space-y-0">
        {activities.map((activity, index) => (
          <div key={activity.id}>
            <div
              className="flex items-start gap-3 py-3 hover:bg-accent transition-colors"
            >
              <div className="flex-shrink-0 mt-0.5">
                <ActivityIcon type={activity.type} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="break-words" style={{ fontSize: 'var(--text-base)' }}>
                  {activity.product}
                </p>
                <p className="text-muted-foreground break-words" style={{ fontSize: 'var(--text-sm)' }}>
                  {getActivityText(activity)}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-muted-foreground" style={{ fontSize: 'var(--text-xs)' }}>
                    {activity.timestamp}
                  </span>
                  <span className="text-muted-foreground" style={{ fontSize: 'var(--text-xs)' }}>
                    •
                  </span>
                  <span className="text-muted-foreground" style={{ fontSize: 'var(--text-xs)' }}>
                    {activity.user}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Diagonal divider between items */}
            {index < activities.length - 1 && (
              <div className="relative h-px my-0">
                <div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: 'linear-gradient(to right, transparent, var(--border) 10%, var(--border) 90%, transparent)'
                  }}
                />
                <div 
                  className="absolute right-0 w-8 h-px"
                  style={{
                    background: 'var(--secondary)',
                    transform: 'skewX(-45deg)',
                    transformOrigin: 'right',
                    opacity: 0.3
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        className="w-full mt-3 px-4 py-2 border border-border hover:bg-accent transition-colors"
        style={{ borderRadius: 'var(--radius)' }}
      >
        <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
          Alle Aktivitäten anzeigen
        </span>
      </button>
    </div>
  );
}