import { Edit, Trash2, Search, AlertTriangle, Package } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  stock: number;
  minStock: number;
  price: number;
  location: string;
}

const mockProducts: Product[] = [
  { id: 1, name: "Laptop Dell XPS 15", sku: "LAP-001", category: "Elektronik", stock: 45, minStock: 10, price: 1299.99, location: "Lager A-12" },
  { id: 2, name: "Bürostuhl Ergonomic Pro", sku: "FUR-023", category: "Möbel", stock: 8, minStock: 15, price: 399.99, location: "Lager B-05" },
  { id: 3, name: "Drucker HP LaserJet", sku: "PRT-008", category: "Elektronik", stock: 23, minStock: 5, price: 549.00, location: "Lager A-08" },
  { id: 4, name: "Schreibtisch Standing", sku: "FUR-045", category: "Möbel", stock: 12, minStock: 8, price: 699.00, location: "Lager B-12" },
  { id: 5, name: "Monitor 27 Zoll 4K", sku: "MON-012", category: "Elektronik", stock: 67, minStock: 20, price: 449.99, location: "Lager A-15" },
  { id: 6, name: "Tastatur Mechanisch", sku: "ACC-034", category: "Zubehör", stock: 5, minStock: 25, price: 129.99, location: "Lager C-03" },
  { id: 7, name: "Maus Wireless", sku: "ACC-035", category: "Zubehör", stock: 156, minStock: 50, price: 49.99, location: "Lager C-04" },
  { id: 8, name: "Headset Noise-Cancelling", sku: "ACC-089", category: "Zubehör", stock: 34, minStock: 15, price: 199.99, location: "Lager C-07" }
];

export function ProductTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products] = useState<Product[]>(mockProducts);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isLowStock = (stock: number, minStock: number) => stock < minStock;

  return (
    <div
      className="bg-card border border-border overflow-hidden relative"
      style={{
        borderRadius: 'var(--radius)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.04)',
        clipPath: 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)'
      }}
    >
      {/* Border on top-left diagonal cut */}
      <svg
        className="absolute top-0 left-0 z-10"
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
        className="absolute bottom-0 right-0 z-10"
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
      {/* Header */}
      <div className="p-4 border-b border-border relative bg-gradient-to-r from-card to-accent/30">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div 
              className="p-2 flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                borderRadius: 'var(--radius)',
                boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)'
              }}
            >
              <Package className="w-5 h-5 text-white" />
            </div>
            <h2 className="break-words">Produktübersicht</h2>
          </div>
          <div className="relative flex-shrink-0 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-input-background border border-input focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ borderRadius: 'var(--radius)' }}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left" style={{ fontSize: 'var(--text-sm)' }}>
                <span className="break-words">Produkt</span>
              </th>
              <th className="px-4 py-3 text-left" style={{ fontSize: 'var(--text-sm)' }}>
                <span className="break-words">SKU</span>
              </th>
              <th className="px-4 py-3 text-left" style={{ fontSize: 'var(--text-sm)' }}>
                <span className="break-words">Kategorie</span>
              </th>
              <th className="px-4 py-3 text-right" style={{ fontSize: 'var(--text-sm)' }}>
                <span className="break-words">Bestand</span>
              </th>
              <th className="px-4 py-3 text-right" style={{ fontSize: 'var(--text-sm)' }}>
                <span className="break-words">Preis</span>
              </th>
              <th className="px-4 py-3 text-left" style={{ fontSize: 'var(--text-sm)' }}>
                <span className="break-words">Standort</span>
              </th>
              <th className="px-4 py-3 text-right" style={{ fontSize: 'var(--text-sm)' }}>
                Aktionen
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b border-border hover:bg-accent transition-colors">
                <td className="px-4 py-3">
                  <span className="break-words" style={{ fontSize: 'var(--text-base)' }}>
                    {product.name}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono break-words" style={{ fontSize: 'var(--text-sm)' }}>
                    {product.sku}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
                    {product.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span
                    className={
                      isLowStock(product.stock, product.minStock)
                        ? 'text-secondary font-semibold'
                        : ''
                    }
                    style={{ fontSize: 'var(--text-base)' }}
                  >
                    {product.stock}
                    {isLowStock(product.stock, product.minStock) && (
                      <AlertTriangle className="w-3.5 h-3.5 ml-1 inline-block" />
                    )}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span style={{ fontSize: 'var(--text-base)' }}>
                    €{product.price.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="break-words" style={{ fontSize: 'var(--text-sm)' }}>
                    {product.location}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      className="p-2 hover:bg-primary/10 text-primary transition-colors"
                      style={{ borderRadius: 'var(--radius)' }}
                      aria-label="Bearbeiten"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 hover:bg-destructive/10 text-destructive transition-colors"
                      style={{ borderRadius: 'var(--radius)' }}
                      aria-label="Löschen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          <p style={{ fontSize: 'var(--text-base)' }}>Keine Produkte gefunden</p>
        </div>
      )}
    </div>
  );
}