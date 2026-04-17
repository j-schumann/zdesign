import { Package } from "lucide-react";
import { InventoryStats } from "./components/InventoryStats";
import { ProductTable } from "./components/ProductTable";
import { AddProductForm } from "./components/AddProductForm";
import { CategoryOverview } from "./components/CategoryOverview";
import { RecentActivity } from "./components/RecentActivity";
import { ThemeToggle } from "./components/ThemeToggle";
import { Navigation } from "./components/Navigation";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <header 
        className="bg-primary text-primary-foreground border-b border-primary/20 shadow-sm relative overflow-hidden"
        style={{
          clipPath: 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)'
        }}
      >
        {/* Thin gradient border on left */}
        <div 
          className="absolute left-0 top-0 bottom-0 w-0.5"
          style={{
            background: 'linear-gradient(to bottom, var(--secondary), transparent)',
          }}
        />
        
        {/* Diagonal accent in bottom-right corner */}
        <div 
          className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
          style={{
            background: 'var(--secondary)',
            clipPath: 'polygon(100% 0, 100% 100%, 0 100%)'
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 relative z-10">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <Package className="w-7 h-7 flex-shrink-0" />
              <h1 className="break-words">Inventarverwaltung</h1>
            </div>
            <ThemeToggle />
          </div>
          
          <Navigation />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <section>
            <InventoryStats />
          </section>

          <section>
            <AddProductForm />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CategoryOverview />
            </div>
            <div>
              <RecentActivity />
            </div>
          </section>

          <section>
            <ProductTable />
          </section>
        </div>
      </main>

      <footer 
        className="bg-card border-t border-border mt-12 relative overflow-hidden"
        style={{
          clipPath: 'polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)'
        }}
      >
        {/* Thin gradient border on left */}
        <div 
          className="absolute left-0 top-0 bottom-0 w-0.5"
          style={{
            background: 'linear-gradient(to bottom, transparent, var(--primary))',
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 relative z-10">
          <p className="text-center text-muted-foreground break-words" style={{ fontSize: 'var(--text-sm)' }}>
            © 2026 Inventarverwaltung. Alle Rechte vorbehalten.
          </p>
        </div>
      </footer>
    </div>
  );
}