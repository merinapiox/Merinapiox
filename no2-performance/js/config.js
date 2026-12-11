// Configuración de NO2 Performance. Rellena estos valores para pasar del modo demo a producción.
// Supabase (plan gratuito): Project Settings > API. La anon key es pública por diseño; la seguridad la dan las políticas RLS de supabase/schema.sql.
window.NO2_CONFIG = {
  supabaseUrl: "",        // ej. "https://abcd1234.supabase.co"
  supabaseAnonKey: "",    // ej. "eyJhbGciOi..."
  whatsapp: "",           // número con prefijo, sin espacios ni +, ej. "34600111222"
  instagram: "",          // usuario sin @, ej. "no2performance"
  email: "",              // correo de contacto
  ciudad: "Barcelona",    // zona de servicio que se muestra en la web
  // Fotos reales del antes/después (misma toma y encuadre). Pon los archivos en img/ y escribe la ruta.
  fotoAntes: "",          // ej. "img/antes.jpg"
  fotoDespues: "",        // ej. "img/despues.jpg"
};
