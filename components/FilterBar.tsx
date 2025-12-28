import { FaSearch, FaFilter } from 'react-icons/fa';

interface Props {
  filters: {
    department: string;
    type: string;
    category: string;
    search: string;
  };
  setFilters: (filters: any) => void;
}

export default function FilterBar({ filters, setFilters }: Props) {
  const departments = ['Todos', 'León', 'Managua', 'Granada', 'Masaya', 'Estelí', 'Matagalpa', 'Chinandega', 'Rivas'];
  const types = ['Todos', 'Restaurante', 'Bar', 'Cafetería', 'Comida Rápida', 'Buffet', 'Parrilla'];
  const categories = ['Todos', 'Comida Tradicional', 'Mariscos', 'Pizza', 'Hamburguesas', 'China', 'Mexicana', 'Bebidas', 'Postres'];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Búsqueda */}
      <div className="mb-6">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, ciudad o categoría..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Departamento */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FaFilter className="inline mr-2" />
            Departamento
          </label>
          <select
            value={filters.department}
            onChange={(e) => setFilters({ ...filters, department: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {/* Tipo */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FaFilter className="inline mr-2" />
            Tipo
          </label>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
          >
            {types.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FaFilter className="inline mr-2" />
            Categoría
          </label>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Botón Limpiar Filtros */}
      {(filters.department !== 'Todos' || filters.type !== 'Todos' || filters.category !== 'Todos' || filters.search) && (
        <div className="mt-4 text-center">
          <button
            onClick={() => setFilters({ department: 'Todos', type: 'Todos', category: 'Todos', search: '' })}
            className="text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            Limpiar Filtros
          </button>
        </div>
      )}
    </div>
  );
}
