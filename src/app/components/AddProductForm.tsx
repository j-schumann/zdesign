import { Plus } from "lucide-react";
import { useState } from "react";

export function AddProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    sku: "LAP-",
    category: "",
    stock: "",
    minStock: "10",
    price: "",
    location: "",
    description: ""
  });

  const [errors, setErrors] = useState({
    name: false,
    sku: false,
    stock: false
  });

  const [touched, setTouched] = useState({
    name: false,
    sku: false,
    stock: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const stockNum = parseInt(formData.stock) || 0;
    const minStockNum = parseInt(formData.minStock) || 0;
    
    const newErrors = {
      name: formData.name.length < 3,
      sku: formData.sku.length < 5,
      stock: stockNum < minStockNum
    };
    
    setErrors(newErrors);
    setTouched({ name: true, sku: true, stock: true });
    
    if (!newErrors.name && !newErrors.sku && !newErrors.stock) {
      console.log("Neues Produkt:", formData);
      // Reset form
      setFormData({
        name: "",
        sku: "LAP-",
        category: "",
        stock: "",
        minStock: "10",
        price: "",
        location: "",
        description: ""
      });
      setErrors({ name: false, sku: false, stock: false });
      setTouched({ name: false, sku: false, stock: false });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Validate on change if already touched
    if (touched[name as keyof typeof touched]) {
      if (name === 'name') {
        setErrors({ ...errors, name: value.length < 3 });
      } else if (name === 'sku') {
        setErrors({ ...errors, sku: value.length < 5 });
      } else if (name === 'stock' || name === 'minStock') {
        const stockNum = name === 'stock' ? parseInt(value) || 0 : parseInt(formData.stock) || 0;
        const minStockNum = name === 'minStock' ? parseInt(value) || 0 : parseInt(formData.minStock) || 0;
        setErrors({ ...errors, stock: stockNum < minStockNum });
      }
    }
  };

  const handleBlur = (field: 'name' | 'sku' | 'stock') => {
    setTouched({ ...touched, [field]: true });
    if (field === 'name') {
      setErrors({ ...errors, name: formData.name.length < 3 });
    } else if (field === 'sku') {
      setErrors({ ...errors, sku: formData.sku.length < 5 });
    } else if (field === 'stock') {
      const stockNum = parseInt(formData.stock) || 0;
      const minStockNum = parseInt(formData.minStock) || 0;
      setErrors({ ...errors, stock: stockNum < minStockNum });
    }
  };

  return (
    <div
      className="bg-card shadow-sm p-4 relative overflow-hidden"
      style={{
        borderRadius: 'var(--radius)',
        boxShadow: '0 1px 3px 0 rgba(16, 185, 129, 0.2), 0 10px 15px -3px rgba(16, 185, 129, 0.05), inset 0 0 0 2px rgba(16, 185, 129, 0.15)',
        background: 'linear-gradient(to bottom right, var(--card), var(--accent))',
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
          background: 'var(--primary)',
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)'
        }}
      />
      
      <h2 className="mb-4 break-words">Neues Produkt hinzufügen</h2>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Required field with error */}
          <div>
            <label htmlFor="name" className="block mb-1 break-words">
              Produktname <span className="text-secondary">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={() => handleBlur('name')}
              className={`w-full px-3 py-2 bg-input-background border ${
                touched.name && errors.name 
                  ? 'border-secondary focus:ring-secondary' 
                  : 'border-input focus:ring-ring'
              } focus:outline-none focus:ring-2`}
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="z.B. Laptop Dell XPS 15"
              aria-invalid={touched.name && errors.name}
              aria-describedby={touched.name && errors.name ? "name-error" : "name-help"}
            />
            {touched.name && errors.name && (
              <p id="name-error" className="mt-1 text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                Der Produktname muss mindestens 3 Zeichen lang sein
              </p>
            )}
            {!touched.name && (
              <p id="name-help" className="mt-1 ml-1 text-muted-foreground italic" style={{ fontSize: '11px' }}>
                Vollständige, eindeutige Bezeichnung
              </p>
            )}
          </div>

          {/* Required field with error and help text */}
          <div>
            <label htmlFor="sku" className="block mb-1 break-words">
              SKU <span className="text-secondary">*</span>
            </label>
            <input
              type="text"
              id="sku"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              onBlur={() => handleBlur('sku')}
              className={`w-full px-3 py-2 bg-input-background border ${
                touched.sku && errors.sku 
                  ? 'border-secondary focus:ring-secondary' 
                  : 'border-input focus:ring-ring'
              } focus:outline-none focus:ring-2 font-mono`}
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="LAP-001"
              aria-invalid={touched.sku && errors.sku}
              aria-describedby={touched.sku && errors.sku ? "sku-error" : "sku-help"}
            />
            {touched.sku && errors.sku && (
              <p id="sku-error" className="mt-1 text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                Die SKU muss mindestens 5 Zeichen lang sein
              </p>
            )}
            {!errors.sku && (
              <p id="sku-help" className="mt-1 ml-1 text-muted-foreground italic" style={{ fontSize: '11px' }}>
                Stock Keeping Unit: eindeutige Artikelnummer
              </p>
            )}
          </div>

          {/* Required field */}
          <div>
            <label htmlFor="category" className="block mb-1 break-words">
              Kategorie <span className="text-secondary">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-input-background border border-input focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ borderRadius: 'var(--radius)' }}
            >
              <option value="">Auswählen...</option>
              <option value="Elektronik">Elektronik</option>
              <option value="Möbel">Möbel</option>
              <option value="Zubehör">Zubehör</option>
              <option value="Bürobedarf">Bürobedarf</option>
              <option value="Werkzeuge">Werkzeuge</option>
            </select>
          </div>

          {/* Required field */}
          <div>
            <label htmlFor="location" className="block mb-1 break-words">
              Standort <span className="text-secondary">*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-input-background border border-input focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="Lager A-12"
            />
          </div>

          {/* Required number field with error validation */}
          <div>
            <label htmlFor="stock" className="block mb-1 break-words">
              Aktueller Bestand <span className="text-secondary">*</span>
            </label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              onBlur={() => handleBlur('stock')}
              required
              min="0"
              className={`w-full px-3 py-2 bg-input-background border ${
                touched.stock && errors.stock 
                  ? 'border-secondary focus:ring-secondary' 
                  : 'border-input focus:ring-ring'
              } focus:outline-none focus:ring-2`}
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="0"
              aria-invalid={touched.stock && errors.stock}
              aria-describedby={touched.stock && errors.stock ? "stock-error" : undefined}
            />
            {touched.stock && errors.stock && (
              <p id="stock-error" className="mt-1 text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                Aktueller Bestand darf nicht unter Mindestbestand liegen
              </p>
            )}
          </div>

          {/* Required number field */}
          <div>
            <label htmlFor="minStock" className="block mb-1 break-words">
              Mindestbestand <span className="text-secondary">*</span>
            </label>
            <input
              type="number"
              id="minStock"
              name="minStock"
              value={formData.minStock}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-3 py-2 bg-input-background border border-input focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="0"
            />
            <p className="mt-1 ml-1 text-muted-foreground italic" style={{ fontSize: '11px' }}>
              Warnung bei Unterschreitung
            </p>
          </div>

          {/* Required number field */}
          <div className="md:col-span-2">
            <label htmlFor="price" className="block mb-1 break-words">
              Preis (€) <span className="text-secondary">*</span>
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              className="w-full px-3 py-2 bg-input-background border border-input focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="0.00"
            />
          </div>

          {/* Optional field */}
          <div className="md:col-span-2">
            <label htmlFor="description" className="block mb-1 break-words text-muted-foreground">
              Beschreibung <span style={{ fontSize: 'var(--text-xs)' }}>(optional)</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 bg-input-background border border-input focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              style={{ borderRadius: 'var(--radius)' }}
              placeholder="Zusätzliche Informationen zum Produkt..."
            />
            <p className="mt-1 ml-1 text-muted-foreground italic" style={{ fontSize: '11px' }}>
              Optionale Produktbeschreibung oder Notizen
            </p>
          </div>
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto bg-primary text-primary-foreground px-6 py-2 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            style={{ borderRadius: 'var(--radius)' }}
          >
            <Plus className="w-5 h-5" />
            <span className="break-words">Produkt hinzufügen</span>
          </button>
          <p className="text-muted-foreground" style={{ fontSize: 'var(--text-xs)' }}>
            <span className="text-secondary">*</span> Pflichtfeld
          </p>
        </div>
      </form>
    </div>
  );
}