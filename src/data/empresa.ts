// Datos de la empresa que aparecen en toda la página.
export const empresa = {
  nombre: 'Nexora Development',
  bajada: 'Next generation technology',
  ciudad: 'Paraguay',
  email: 'nexoradevelopmentpy@gmail.com', // provisorio hasta tener el correo del dominio
  // WhatsApp de la empresa: número internacional sin "+" ni espacios (ej. '595981123456').
  // Vacío = la página no muestra el botón de WhatsApp.
  whatsapp: '595971211597',
  whatsappVisible: '+595 971 211 597',
  horario: 'Lunes a viernes, de 7:00 a 18:00', // si cambia, cambiar también openingHoursSpecification en index.astro
};

// Titular legal (aviso legal y privacidad). Nexora todavía no está inscripta como EAS:
// el titular es una persona física. Cambiar acá cuando se inscriba.
export const titular = {
  nombre: 'Cristhian Gonzalo Marecos Sánchez',
  tipo: 'persona física',
  ruc: '5361412-7',
  calle: 'Mujer Paraguaya c/ Saavedra',
  localidad: 'Pilar',
  departamento: 'Ñeembucú',
  get domicilio() {
    return `${this.calle}, ${this.localidad}, ${this.departamento}, Paraguay`;
  },
};

// `foto`: archivo cuadrado en `public/equipo/` en WebP y de menos de 200 KB (ej. '/equipo/cristhian.webp'); sin foto se muestran las iniciales.
export const equipo: { nombre: string; rol?: string; foto?: string }[] = [
  { nombre: 'Cristhian Marecos', rol: 'Ingeniero, fundador' },
  { nombre: 'Roberto Amarilla', rol: 'Analista de sistemas, cofundador' },
];
