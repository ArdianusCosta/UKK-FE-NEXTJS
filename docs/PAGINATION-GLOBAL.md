# Global Pagination Documentation

## 📋 Overview

Sistem pagination global yang dapat digunakan di seluruh aplikasi untuk mengelola data dengan jumlah besar secara efisien.

## 🏗️ Architecture

### 1. Hook: `usePagination`
Location: `hooks/use-pagination.ts`

Hook reusable untuk mengelola logika pagination di seluruh aplikasi.

#### Features:
- **Auto-calculation**: Menghitung total halaman otomatis
- **Data slicing**: Memotong data sesuai halaman aktif
- **Navigation methods**: Fungsi untuk navigasi halaman
- **Index tracking**: Melacak start/end index untuk info display

#### Usage:
```typescript
const {
  currentPage,
  totalPages,
  paginatedData,
  startIndex,
  endIndex,
  setCurrentPage,
  nextPage,
  prevPage,
  goToPage,
  resetPage,
} = usePagination({
  data: filteredData,
  itemsPerPage: 10,
  initialPage: 1,
});
```

#### Parameters:
- `data`: Array data yang akan dipaginasi
- `itemsPerPage`: Jumlah item per halaman (default: 10)
- `initialPage`: Halaman awal (default: 1)

#### Returns:
- `currentPage`: Halaman aktif saat ini
- `totalPages`: Total jumlah halaman
- `paginatedData`: Data yang sudah dipotong sesuai halaman
- `startIndex`: Index awal data pada halaman ini
- `endIndex`: Index akhir data pada halaman ini
- `setCurrentPage`: Fungsi untuk mengubah halaman
- `nextPage`: Fungsi untuk ke halaman berikutnya
- `prevPage`: Fungsi untuk ke halaman sebelumnya
- `goToPage`: Fungsi untuk loncat ke halaman tertentu
- `resetPage`: Fungsi untuk reset ke halaman 1

### 2. Component: `CustomPagination`
Location: `components/CustomPagination.tsx`

Komponen UI untuk menampilkan pagination controls dengan design yang konsisten.

#### Features:
- **Responsive design**: Adaptif untuk mobile dan desktop
- **Ellipsis support**: Menampilkan "..." untuk jumlah halaman besar
- **Info display**: Opsional menampilkan info data
- **Theme support**: Mendukung dark/light mode
- **Disabled states**: Tombol prev/next disabled di batas halaman

#### Props:
```typescript
interface CustomPaginationProps {
  currentPage: number;           // Halaman aktif
  totalPages: number;           // Total halaman
  onPageChange: (page: number) => void; // Callback handler
  className?: string;           // Additional CSS classes
  showInfo?: boolean;           // Tampilkan info data
  totalItems?: number;          // Total jumlah item
  startIndex?: number;          // Index awal
  endIndex?: number;            // Index akhir
}
```

#### Usage Examples:

##### Basic Usage:
```tsx
<CustomPagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
/>
```

##### With Info Display:
```tsx
<CustomPagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  showInfo={true}
  totalItems={filteredData.length}
  startIndex={startIndex}
  endIndex={endIndex}
/>
```

##### With Custom Styling:
```tsx
<CustomPagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  className="mt-8"
  showInfo={true}
  totalItems={filteredData.length}
  startIndex={startIndex}
  endIndex={endIndex}
/>
```

## 🚀 Implementation Guide

### Step 1: Import Hook and Component
```tsx
import { usePagination } from '@/hooks/use-pagination';
import { CustomPagination } from '@/components/CustomPagination';
```

### Step 2: Setup Data and Filtering
```tsx
// Filter data based on search
const filteredData = useMemo(() => {
  if (!searchValue) return mockData;
  
  const searchTerm = searchValue.toLowerCase();
  return mockData.filter(item => 
    item.name.toLowerCase().includes(searchTerm)
  );
}, [searchValue]);
```

### Step 3: Use Pagination Hook
```tsx
const {
  currentPage,
  totalPages,
  paginatedData,
  startIndex,
  endIndex,
  setCurrentPage,
} = usePagination({
  data: filteredData,
  itemsPerPage: 8, // Custom items per page
});
```

### Step 4: Render Data
```tsx
// Map through paginatedData instead of original data
{paginatedData.map((item) => (
  <div key={item.id}>
    {/* Render item */}
  </div>
))}
```

### Step 5: Add Pagination Component
```tsx
<CustomPagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  showInfo={true}
  totalItems={filteredData.length}
  startIndex={startIndex}
  endIndex={endIndex}
/>
```

## 🎨 Design Features

### Visual Elements:
- **Red theme**: Menggunakan warna merah sesuai brand aplikasi
- **Dark mode support**: Kontras warna optimal untuk tema gelap
- **Hover effects**: Smooth transitions dan visual feedback
- **Active state**: Indikator halaman aktif yang jelas
- **Disabled states**: Tombol non-aktif dengan opacity reduced

### Responsive Behavior:
- **Desktop**: Full text "Previous/Next" + info display
- **Mobile**: Icon-only buttons + compact layout
- **Tablet**: Hybrid layout dengan adaptive spacing

### Ellipsis Logic:
- **≤ 5 pages**: Tampilkan semua halaman
- **> 5 pages**: Tampilkan dengan ellipsis
- **Near start**: 1, 2, 3, ..., last
- **Near end**: 1, ..., last-2, last-1, last
- **Middle**: 1, ..., current-1, current, current+1, ..., last

## 📱 Examples in App

### 1. Alat Peminjaman (`/alat`)
- **Items per page**: 10
- **Features**: Search + pagination
- **Layout**: Table + card responsive

### 2. Member (`/member`)
- **Items per page**: 8
- **Features**: Search + pagination
- **Layout**: Table dengan avatar

## 🔧 Advanced Usage

### Custom Items Per Page:
```tsx
const [itemsPerPage, setItemsPerPage] = useState(10);

const pagination = usePagination({
  data: filteredData,
  itemsPerPage,
});

// Dropdown untuk mengubah items per page
<Select value={itemsPerPage} onValueChange={setItemsPerPage}>
  <SelectItem value="5">5 per halaman</SelectItem>
  <SelectItem value="10">10 per halaman</SelectItem>
  <SelectItem value="20">20 per halaman</SelectItem>
  <SelectItem value="50">50 per halaman</SelectItem>
</Select>
```

### URL Sync:
```tsx
// Sync pagination dengan URL query params
const [searchParams, setSearchParams] = useSearchParams();
const pageFromUrl = parseInt(searchParams.get('page') || '1');

const pagination = usePagination({
  data: filteredData,
  initialPage: pageFromUrl,
});

// Update URL ketika page berubah
useEffect(() => {
  setSearchParams(prev => {
    const newParams = new URLSearchParams(prev);
    newParams.set('page', currentPage.toString());
    return newParams;
  });
}, [currentPage]);
```

### Server-Side Pagination:
```tsx
// Untuk API dengan server-side pagination
const [data, setData] = useState([]);
const [totalCount, setTotalCount] = useState(0);

const fetchData = async (page: number) => {
  const response = await fetch(`/api/data?page=${page}&limit=10`);
  const result = await response.json();
  setData(result.data);
  setTotalCount(result.total);
};

const totalPages = Math.ceil(totalCount / 10);
```

## 🎯 Best Practices

### Performance:
- **Memoization**: Gunakan `useMemo` untuk filtering data
- **Debouncing**: Debounce search input untuk performance
- **Virtual scrolling**: Untuk dataset sangat besar (>1000 items)

### UX:
- **Loading states**: Tampilkan skeleton saat loading
- **Empty states**: Pesan yang jelas ketika tidak ada data
- **Page reset**: Reset ke halaman 1 ketika search berubah
- **Scroll to top**: Scroll ke atas ketika ganti halaman

### Accessibility:
- **Keyboard navigation**: Support tab dan arrow keys
- **Screen reader**: ARIA labels untuk pagination controls
- **Focus management**: Focus management yang baik

## 🐛 Troubleshooting

### Common Issues:

1. **Pagination tidak muncul**
   - Pastikan `totalPages > 1`
   - Cek apakah data ada isinya

2. **Data tidak berubah**
   - Pastikan menggunakan `paginatedData` bukan data asli
   - Cek filter logic

3. **Index salah**
   - Gunakan `startIndex + 1` untuk display (karena 0-based)
   - Gunakan `endIndex` yang sudah dihitung hook

4. **Performance issues**
   - Gunakan `useMemo` untuk expensive operations
   - Pertimbangkan virtual scrolling untuk data besar

## 🔄 Migration Guide

### Dari Manual Pagination:
```tsx
// Before (Manual)
const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 10;
const totalPages = Math.ceil(data.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

// After (Hook)
const {
  currentPage,
  totalPages,
  paginatedData,
  startIndex,
  setCurrentPage,
} = usePagination({
  data,
  itemsPerPage: 10,
});
```

## 📝 Notes

- Pagination hook stateless (tidak menyimpan data)
- Component fully customizable dengan className
- Support untuk server-side pagination
- Built-in accessibility features
- TypeScript fully typed
