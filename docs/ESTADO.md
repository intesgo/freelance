# Estado de FREELANCE — se lee al arrancar cada sesión

> Hoja viva. **Actualízala al terminar cada tarea** (qué se hizo, qué quedó pendiente).
> Es solo documentación: cambiarla NO dispara el robot de publicación.
> No re-listar como pendiente lo que el dueño ya dio por resuelto.

## Versiones publicadas (29/11/2026)
- Sistema Web **b263** · caché **freelance-v377** · freelance-completo v488 · Comisionista v198 · socio v64 · proveedor v79 · transportista v39.
- Historial San Agustín (Sistema Web, b263, opción 1 en las tres): Clientes › tarjeta «Por recuperar» (`HIST_CLIENTES`, `histClientesWeb`, `estadoRecuperarWeb`, `TablaRecuperarWeb`: 3+ compras y más del doble de su ritmo sin comprar, mín. 30 días; excluye nombres del equipo de oficina); ficha con Lo que compra, Último precio, Promedio por compra y Comisión generada; ranking desde el historial si el maestro no trae compras. Comisiones › «Estado de cuenta» (`ECTA_SA`): imagen mes a mes + PDF con detalle, solo lo pendiente y según el filtro de proveedor. Base (aprobado 29/11): teléfono/correo de 40 clientes CLI-040..088 desde sus facturas SA.
- Robot: pruebas en 8 máquinas (~1¾ min por publicación). Vista previa: push a cualquier rama → intesgo.app/prueba/ (~1 min).

## Lo último que se hizo (29/11/2026)
- Pestañas abajo (Sistema Web, b262, opción 2 elegida en maqueta de 5): los módulos abiertos van abajo como hojas de Excel en barra oscura igual al menú (`PestanasAbajo`, usa `tabs`/`cerrarTab`); se quitó la barra de los 5 más usados (`DockModulos`). Menú lateral sin barras de desplazamiento (`sb-sin-barra`).
- Cabecera y barra de abajo (Sistema Web, b261, opción 2): cabecera en una sola línea (menú, campana y Salir dentro); se quitó la fila de módulos abiertos; barra oscura abajo con los 5 módulos más usados (`DockModulos`, cuenta en el navegador `freelance_web_dock_usos_v1`); pantalla de alto fijo (el contenido baja por dentro). En Comisiones las 4 cifras van en la fila de pestañas (`cifrasA`/`datosA`).
- Comisiones (Sistema Web, b260): opción A aprobada — filtros rectangulares año/mes/proveedor/estado/Real-Estimado, 4 cifras, tabla mes → cliente → factura; pestañas Comisiones + Rentabilidad; barra de desplazamiento oscura en todo el Sistema Web.
- Base: 335 comisiones históricas de San Agustín (`COM-HIST-…`, sub FRL-RR) con columna `fuente_monto` real/estimado y nota; 109 marcadas Pagadas según las NC.
- Pedidos (Sistema Web): buscador por palabras sueltas, en cualquier orden y sin tildes (b259).
- Base: 335 ventas históricas de Piladora San Agustín cargadas en Pedidos como **historial cerrado**
  (`origen_canal='historico_whatsapp'`, N.º `FA-SA-<factura>`, sub_id FRL-RR): no tocan cartera ni comisiones.
  Tabla aparte `facturas_prov_historico` con las 515 facturas (columna `contado` firme/probable).
- Base: 49 clientes nuevos (CLI-040…CLI-088) creados desde esas facturas; quedaron EN_REVISION, sin cupo.
- Base: RUC corregidos de Mónica Albán, Roceluma y Ana Lucía Gordillo.
- Tiempos: regla de pruebas por área, robot en 8 partes, pruebas con esbuild, mapa del Sistema Web, vista previa.

## Pendientes abiertos
- Comisiones: los montos «estimado» (tarifa $1,20/qq hasta ago-2025, $2,50 desde sep-2025, +$1 contado) se corrigen con los reportes reales de San Agustín cuando lleguen. Mayo–julio 2026 en Comisiones son datos DEMO.
- **Pedido PED-2026-000004 (Castillo, 27/08):** dice 1.000 qq y factura «001002005869» (no existe); real = SA 2962 (450 qq) + Berman 106 (50 qq).
  Infla Cartera ($38.000 vencido) y su comisión ($1.000 vs $2.250 del reporte de SA). Corregir con aprobación del dueño (Cowork/base).
- Enlazar en `facturas_prov_historico` el pedido de FREELANCE que corresponde (PED-000001 ↔ 2897, PED-000004 ↔ 2962) — propuesto, sin respuesta.
- 178 facturas de San Agustín **sin monto** (no vino el PDF): esperan el Excel de Mayrita.
- 14 ventas de contado **probables** por confirmar (Anrango, Libardo Cajas, Daquilema, Macroasociados, Barreiro, Distarias 3018).
- Los 3 clientes con RUC corregido tenían «ruc_verificado» puesto sobre el RUC viejo: re-verificar.
- Comisiones San Agustín: reportes feb–oct 2026, pagos de Berman, NC 427/429/430/432 sin PDF, 2.000 qq de Roceluma.
