# Contexto del Proyecto — Sitio Web Soluciones Market (`www.solumarket.co`)

Este documento sirve como referencia de contexto para asistentes de IA y desarrolladores que trabajen en el mantenimiento o mejora del sitio web de **Soluciones Market**.

---

## 1. Identidad de la Empresa

- **Nombre comercial:** Soluciones Market
- **Razón social:** Soluciones Market S.A.S.
- **NIT:** `900959439-0`
- **Dominio:** `www.solumarket.co`
- **Ubicación:** Medellín, Antioquia, Colombia
- **Teléfono fijo:** `2041973` (`+57 604 2041973`)
- **WhatsApp:** `2041973` (`https://wa.me/576042041973`)
- **Correo electrónico:** `info@solumarket.co`
- **Carpeta fuente de documentación comercial (local):** `C:\Users\Andres\Documents\Market` (contiene facturas, cotizaciones, brochure corporativo, logo original `Logo.png` e imágenes en `Sitio\`).

> **Nota importante sobre contacto:** Aunque algunos documentos antiguos mencionan otro número móvil, los datos oficiales y vigentes para el sitio web son: Teléfono fijo `2041973`, WhatsApp `2041973` y correo `info@solumarket.co`.

---

## 2. Arquitectura y Despliegue

El sitio está diseñado como una **web estática pura (sin dependencias ni paso de compilación)** para alojarse directamente en **GitHub Pages**.

### Estructura de archivos (`D:\SoluMarket`)
```text
D:\SoluMarket\
├── index.html                 # Página principal (landing corporativa)
├── CNAME                      # Dominio personalizado: www.solumarket.co
├── .nojekyll                  # Desactiva procesamiento Jekyll en GitHub Pages
├── CONTEXT.md                 # Este archivo de contexto
└── assets\
    ├── css\
    │   └── styles.css         # Estilos responsivos y variables de diseño
    ├── js\
    │   └── main.js            # Menú móvil, pestañas de software y formulario
    └── img\
        ├── logo.png           # Logo optimizado para web (37 KB, original era 6.8 MB)
        ├── officemarket.jpg   # Captura de OfficeMarket
        ├── supermarket.jpg    # Captura de SuperMarket POS
        ├── movilmarket.jpg    # Captura de MovilMarket
        └── pos-factura.png    # Imagen de equipamiento/facturación POS
```

---

## 3. Portafolio de Productos y Servicios

1. **Comercialización de Equipos de Cómputo:** PCs de escritorio, portátiles, All-in-One, servidores torre/rack, discos duros, periféricos, sistemas UPS y licenciamiento oficial.
2. **Software Administrativo y POS (Ecosistema Market):**
   - **OfficeMarket:** Software administrativo integral (compras, ventas, cotizaciones, pedidos, inventarios multibodega, cartera CxC, comisiones).
   - **SuperMarket POS:** Facturación rápida en tirilla (resolución DIAN), integración con lectores de código de barras y básculas, ideal para supermercados, fruvers, carnicerías, droguerías y tiendas.
   - **MovilMarket:** Movilidad comercial para toma de pedidos y consultas en campo.
3. **Desarrollo de Software a la Medida:** Aplicaciones web, de escritorio y móviles, integraciones con bases de datos/APIs y automatización de procesos.
4. **Instalación de Redes de Cómputo y Ciberseguridad:** Cableado estructurado certificado, WiFi empresarial (Access Points, VLANs), firewalls/enrutamiento avanzado (MikroTik/RouterBoard, QoS para VoIP/POS), VPN entre sedes y redundancia de internet (Failover).
5. **Sistemas de Videovigilancia CCTV y Respaldo Eléctrico:** Cámaras HD/4K con visión nocturna y monitoreo remoto móvil/PC, grabadores NVR/DVR 24/7 y sistemas UPS.
6. **Servicios Especializados de IT y Telefonía IP (VoIP):** Centrales telefónicas IP (PBX virtual/on-premise), IVR, colas, extensiones móviles, teléfonos SIP, diademas, virtualización de servidores, backups RAID/Cloud y soporte técnico híbrido (remoto y presencial).

### Diferenciales Competitivos
- Implementación llave en mano (configuración de equipos y carga de productos desde Excel).
- Capacitación a usuarios y diseño de tirilla personalizada con logotipo.
- Soporte híbrido (mesa de ayuda remota + asistencia presencial).

### Clientes de Referencia
Laboratorios Cero, Codiplax S.A., La Media Naranja, Repares S.A., Tiendas Ideal, Mayorplus, Mangueras y Bandas, Tecniempaques S.A.S., Chorizo Antioqueño, Todo en Papelería, Uniformes y Suministros, Diamantina & La Perla.

---

## 4. Guía de Diseño y Convenciones

- **Idioma y tono:** Español (Colombia), tono profesional, cercano, claro y orientado a negocios/pymes.
- **Paleta de colores (`assets/css/styles.css`):**
  - Azul marino corporativo: `#0f172a` (`--navy`)
  - Azul primario: `#0284c7` (`--primary`) y `#0369a1` (`--primary-dark`)
  - Cian secundario: `#06b6d4` (`--secondary`)
  - Acento: `#f59e0b` (`--accent`)
  - WhatsApp: `#25d366` (`--whatsapp`)
  - Superficie clara: `#f8fafc` (`--surface`)
- **Tipografías (Google Fonts):** `Outfit` (títulos y encabezados) y `Plus Jakarta Sans` (cuerpo de texto).
- **Formulario de contacto:** Al ser un sitio estático en GitHub Pages, el formulario en `main.js` construye un mensaje prellenado y permite enviarlo por **WhatsApp** o por **correo (`mailto:`)** sin requerir servidor backend.

---

## 5. Reglas y Sugerencias para Futuras Mejoras

### Reglas técnicas
- Mantener compatibilidad total con **GitHub Pages** (archivos estáticos en la raíz).
- Optimizar siempre cualquier imagen nueva antes de subirla (preferir WebP o PNG/JPG comprimidos).
- Conservar el archivo `CNAME` (`www.solumarket.co`) y `.nojekyll`.

### Ideas de evolución futura
- **SEO avanzado:** Agregar datos estructurados JSON-LD (`LocalBusiness` / `Organization`), `sitemap.xml` y `robots.txt`.
- **Páginas dedicadas:** Separar páginas individuales para `OfficeMarket`, `Kits POS`, `Redes y Telefonía IP` y `CCTV` si crece el contenido.
- **Formulario directo sin abrir app externa:** Integrar un servicio gratuito para sitios estáticos (como Formspree o Web3Forms) manteniendo WhatsApp como opción rápida.
- **Catálogo de Kits POS / Equipos:** Añadir tarjetas con paquetes sugeridos (Básico, Estándar, Empresarial) y botón directo de cotización por paquete.
- **Testimonios y galería real:** Incorporar fotos reales de instalaciones de redes, CCTV y puntos de venta implementados.
