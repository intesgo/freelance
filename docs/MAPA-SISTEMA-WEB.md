# Mapa del Sistema Web (generado · no editar a mano)

Se regenera con `node scripts/mapa.js`. Versiones: sistema-web v259 · freelance-completo v488 · Comisionista v198 · socio-comercial v64 · proveedor-freelance v79 · transportista-app v39 · caché freelance-v373.

| Módulo (menú) | key | Componente | Líneas en sistema-web.html | Pruebas que lo cubren |
|---|---|---|---|---|
| Dashboard — Panel del freelance | dashboard | PortadaWeb | 18502–18537 | ARNES_SECCIONES_WEB |
| Clientes — Maestro y cupos | clientes | ClientesWeb | 22150–22770 | ARNES_SECCIONES_WEB, test_cambios_422, test_ficha_cliente |
| Solicitudes — Aprobaciones y elevadas | solicitudes | SolicitudesWeb | 17219–17483 | ARNES_SECCIONES_WEB |
| Pedidos — Gestión y seguimiento de pedidos | pedidos | PedidosWeb | 6252–8010 | ARNES_SECCIONES_WEB, test_cambios_422, test_equiv_obligatoria, test_estados_paridad_web, test_paridad_conv_web, test_paridad_cupo_app, test_paridad_cupo_web, test_paridad_piso_web, test_pedido_condicion, test_pedido_cupo, test_pedido_guiado, test_pedido_numero_modal, test_pedidos_busca_web, test_pedidos_carga_web, test_pedidos_cliente, test_web_sin_fallback |
| Logística — Despacho y entregas | trazabilidad | TrazabilidadWeb | 2839–5183 | ARNES_SECCIONES_WEB, test_logistica_log001 |
| Control de calidad — Arroz · al recibir | calidad | CalidadWeb | 20450–20584 | — |
| Cobranza — Cartera · conciliación de pagos | cobranza | CobranzaWeb | 13298–13972 | ARNES_SECCIONES_WEB |
| Pagos — Transportistas, estibadores, equipo | pagos | PagosWeb | 19491–19643 | ARNES_SECCIONES_WEB, test_fe03_pagos |
| Comisiones — Cortes y anticipos | comisiones | ComisionesWeb | 19644–19972 | ARNES_SECCIONES_WEB |
| Conciliación — Cuenta corriente con piladoras | conciliacion | ConciliacionWeb | 16397–16704 | ARNES_SECCIONES_WEB |
| Productos — Catálogo, precios y promociones | catalogo | CatalogoWeb | 8213–9159 | ARNES_SECCIONES_WEB, test_catalogo_variedad, test_modal_scroll, test_nuevo_prod_piladora, test_piladoras_web |
| Unidades / Presentaciones — Catálogo de unidades y su peso en quintales | unidades | CatalogoUnidadesWeb | 9444–9699 | ARNES_SECCIONES_WEB |
| Promociones — Compra y lleva · quién la paga y hasta cuándo | promos | PromocionesWeb | 10369–10546 | ARNES_SECCIONES_WEB, test_promos_carga |
| Emparejar códigos — Códigos del proveedor → catálogo | emparejar | EmparejarWeb | 15478–15764 | ARNES_SECCIONES_WEB |
| Marcas — Exclusividad por zona | marcas | MarcasWeb | 20169–20309 | — |
| Piladoras — Fichas y datos de piladoras | preciosvig | — | — | — |
| Precios — Actualizar costos y precios por piladora | precios | — | — | — |
| Tarifas de logística — Zonas, chóferes y estibadores | tarifasfe | TarifasFEWeb | 12126–12590 | ARNES_SECCIONES_WEB, test_fe01_tarifas |
| Documentos — Custodia · cadena de documentos | documentos | CustodiaWeb | 15765–16396 | ARNES_SECCIONES_WEB |
| Mensajes — Equipo y clientes informados | comunicacion | ComunicacionWeb | 17813–18196 | ARNES_SECCIONES_WEB |
| Auditoría — Quién hizo qué y cuándo | auditoria | AuditoriaWeb | 15217–15477 | ARNES_SECCIONES_WEB |
| Fallos — Reportes del equipo y comité | fallos | FallosWeb | 15089–15216 | — |
| Avisos — Quién recibe y qué se envía | avisos | AvisosWeb | 13973–14128 | ARNES_SECCIONES_WEB |
| Reportes — Rankings y exportación | reportes | ReportesWeb | 16705–17218 | ARNES_SECCIONES_WEB |
| Socio comercial — Acuerdo, permisos y cuenta | socio | SocioWeb | 18605–18813 | ARNES_SECCIONES_WEB |
| Notificaciones — Avisos por rol y persona | notifgob | NotificacionesWeb | 18814–18926 | ARNES_SECCIONES_WEB |
| Configuración — Preferencias del sistema | config | ConfiguracionWeb | 19134–19286 | ARNES_SECCIONES_WEB |
| Empresas — Licencias dadas de alta | empresas | — | — | — |
| Cuentas del equipo — Altas, bajas y enlaces de entrada | cuentas | CuentasWeb | 14129–14923 | ARNES_SECCIONES_WEB, test_cuentas |
| Administración — Módulos y permisos | admin | AdminPlataforma | 5642–5920 | — |

Pruebas atadas a versión/caché (correr siempre al subir VERSION/CACHE): test_cambios_419, test_cambios_422, test_fe01_tarifas, test_fe03_pagos.
