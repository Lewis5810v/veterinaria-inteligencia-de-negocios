import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import PublicLayout from '../components/PublicLayout';
import { Package, Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('nombre');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const { data: productos = [], isLoading, isError } = useQuery({
    queryKey: ['catalogo'],
    queryFn: () => api.get('/api/catalogo/productos').then((r) => r.data),
  });

  const filteredAndSorted = useMemo(() => {
    let result = productos.filter((p) =>
      p.nomProducto?.toLowerCase().includes(search.toLowerCase())
    );
    result.sort((a, b) => {
      if (sortBy === 'precio') return a.precioUnitario - b.precioUnitario;
      return a.nomProducto?.localeCompare(b.nomProducto);
    });
    return result;
  }, [productos, search, sortBy]);

  const paginated = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredAndSorted.slice(start, start + itemsPerPage);
  }, [filteredAndSorted, page]);

  const totalPages = Math.ceil(filteredAndSorted.length / itemsPerPage);

  return (
    <PublicLayout>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-8 text-center">Catálogo de Productos</h1>
        <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              className="w-full border pl-10 p-3 rounded"
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <select 
            className="border p-3 rounded bg-white"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="nombre">Ordenar por Nombre</option>
            <option value="precio">Ordenar por Precio</option>
          </select>
        </div>

        {isLoading ? (
          <p className="text-gray-500 text-center py-10">Cargando catálogo...</p>
        ) : isError ? (
          <p className="text-red-500 text-center py-10">Error al cargar productos</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((p) => (
                <div key={p.idProducto} className="bg-white rounded-lg shadow p-6 border hover:shadow-lg transition">
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="w-5 h-5 text-blue-500" />
                    <h2 className="font-bold text-lg">{p.nomProducto}</h2>
                  </div>
                  <p className="text-gray-600 text-sm mb-2 h-10 overflow-hidden">{p.descripcion || 'Sin descripción'}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {p.categoria && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{p.categoria}</span>}
                    {p.unidad && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{p.unidad}</span>}
                  </div>
                  <p className="text-2xl font-bold text-green-700">S/{p.precioUnitario?.toFixed(2)}</p>
                  <p className="text-xs text-gray-400 mt-1">Stock: {p.stockActual ?? 0} unidades</p>
                </div>
              ))}
              {paginated.length === 0 && (
                <p className="col-span-full text-center text-gray-400 py-8">No se encontraron productos</p>
              )}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-10">
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="p-2 border rounded disabled:opacity-50"><ChevronLeft /></button>
                <span>Página {page} de {totalPages}</span>
                <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="p-2 border rounded disabled:opacity-50"><ChevronRight /></button>
              </div>
            )}
          </>
        )}
      </div>
    </PublicLayout>
  );
}
