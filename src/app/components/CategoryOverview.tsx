import { BarChart3 } from "lucide-react";

interface CategoryData {
  name: string;
  count: number;
  value: number;
  percentage: number;
}

const categories: CategoryData[] = [
  { name: "Elektronik", count: 523, value: 45230, percentage: 35 },
  { name: "Möbel", count: 234, value: 28900, percentage: 23 },
  { name: "Zubehör", count: 356, value: 18450, percentage: 14 },
  { name: "Bürobedarf", count: 89, value: 12340, percentage: 10 },
  { name: "Werkzeuge", count: 45, value: 22530, percentage: 18 }
];

export function CategoryOverview() {
  return (
    <div 
      className="bg-card border-0 p-5 relative overflow-hidden" 
      style={{ 
        borderRadius: 'var(--radius)',
        boxShadow: '0 1px 3px 0 rgba(16, 185, 129, 0.2), 0 10px 15px -3px rgba(16, 185, 129, 0.05), inset 0 0 0 1px rgba(16, 185, 129, 0.1)',
        clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)'
      }}
    >
      {/* Gradient border on left */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{
          background: 'linear-gradient(to bottom, var(--primary), var(--secondary))',
        }}
      />
      
      {/* Diagonal accent in bottom-right corner */}
      <div 
        className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
        style={{
          background: 'var(--primary)',
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)'
        }}
      />
      
      <div className="flex items-center gap-3 mb-4 relative">
        <div 
          className="p-2 flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            borderRadius: 'var(--radius)',
            boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)'
          }}
        >
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <h2 className="break-words">Kategorieübersicht</h2>
      </div>

      <div className="space-y-3">
        {categories.map((category) => (
          <div key={category.name}>
            <div className="flex items-center justify-between mb-1">
              <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
                {category.name}
              </span>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-muted-foreground" style={{ fontSize: 'var(--text-sm)' }}>
                  {category.count} Stk
                </span>
                <span style={{ fontSize: 'var(--text-sm)' }}>
                  €{category.value.toLocaleString('de-DE')}
                </span>
              </div>
            </div>
            <div className="h-2 bg-muted overflow-hidden" style={{ borderRadius: 'var(--radius)' }}>
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ 
                  width: `${category.percentage}%`,
                  borderRadius: 'var(--radius)'
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
            Gesamt
          </span>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-muted-foreground" style={{ fontSize: 'var(--text-sm)' }}>
              {categories.reduce((sum, cat) => sum + cat.count, 0)} Stk
            </span>
            <span className="font-semibold" style={{ fontSize: 'var(--text-sm)' }}>
              €{categories.reduce((sum, cat) => sum + cat.value, 0).toLocaleString('de-DE')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}