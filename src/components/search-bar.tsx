import { CalendarDays, Compass, MapPin, Search } from "lucide-react";
import { addDays, today } from "@/domain/booking";
import { business, categories, cities } from "@/domain/config";

export function SearchBar() {
  const start = today();
  return (
    <form className="search-bar" action="/explorar" aria-label="Buscar un plan">
      <label><Compass size={20} aria-hidden="true" /><span>¿Qué plan?<select name="categoria" defaultValue="">
        <option value="">Cualquier actividad</option>
        {categories.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}
      </select></span></label>
      <label><MapPin size={20} aria-hidden="true" /><span>¿Dónde?<select name="lugar" defaultValue="">
        <option value="">Ciudad o en línea</option>
        {cities.map((city) => <option key={city.id} value={city.id}>{city.label}</option>)}
        <option value="virtual">En línea</option>
      </select></span></label>
      <label className="search-date"><CalendarDays size={20} aria-hidden="true" /><span>¿Cuándo?<input type="date" name="fecha" min={start} max={addDays(start, business.bookingWindowDays)} /></span></label>
      <button type="submit" className="button search-submit"><Search size={18} aria-hidden="true" /> Explorar</button>
    </form>
  );
}
