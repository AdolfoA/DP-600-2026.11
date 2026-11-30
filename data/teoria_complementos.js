// Complementos: habilidades de la guía oficial DP-600 (Skills measured as of October 19, 2026) que los módulos del syllabus no desarrollan a fondo.
// Lecciones de elaboración propia, contrastadas con la documentación oficial de Microsoft Learn (revisada el 29/11/2026).
// Cada módulo enlaza a la página de documentación principal; los enlaces por habilidad están en la pestaña Temario.
window.TEORIA = window.TEORIA || [];
window.TEORIA.push(

{
  id: "mx1", ruta: "Complementos de la guía de estudio", titulo: "Seguridad, gobierno y activos reutilizables (complemento)",
  url: "https://learn.microsoft.com/en-us/fabric/security/permission-model",
  objetivos: [
    "Distinguir los controles de acceso de workspace, de item y de datos (fila, columna, objeto y archivo).",
    "Aplicar etiquetas de sensibilidad y respaldar (endorse) items.",
    "Usar el análisis de impacto y los activos reutilizables (.pbit, .pbids, semantic models compartidos)."
  ],
  habilidades: ["s1.1", "s1.2", "s1.3", "s1.4", "s1.5", "s2.4", "s2.6"],
  unidades: [
    { t: "Tres capas de acceso: workspace, item y datos", c: [
      "En Fabric el acceso se concede en capas. Cuanto más abajo, más fino es el control:",
      { tabla: [
        ["Capa", "Cómo se concede", "Ejemplo"],
        ["Workspace", "Roles Admin, Member, Contributor, Viewer", "Un analista con Viewer ve todos los items del workspace, pero no los edita."],
        ["Item", "Compartir el item con permisos concretos", "Compartir un warehouse con ReadData sin dar acceso al workspace."],
        ["Datos", "RLS/CLS/DDM en T-SQL, OneLake security, RLS/OLS del semantic model", "Cada vendedor solo ve las filas de su región."]
      ] },
      { ul: [
        "Viewer: solo lectura. En el warehouse y el SQL analytics endpoint, Viewer puede consultar con T-SQL (ReadData).",
        "Contributor: crea, edita y elimina items; no comparte ni gestiona accesos.",
        "Member: todo lo de Contributor, más compartir items y añadir miembros con su rol o inferiores.",
        "Admin: control total, incluidos añadir o quitar Admins y eliminar el workspace."
      ] },
      { tip: "Mínimo privilegio: si alguien solo necesita un item, compártelo a nivel de item en lugar de darle un rol de workspace." }
    ] },
    { t: "Seguridad a nivel de fila, columna, objeto y archivo", c: [
      { tabla: [
        ["Control", "Dónde", "Cómo"],
        ["Fila (RLS)", "Warehouse / SQL analytics endpoint", "Función de predicado inline + CREATE SECURITY POLICY ... ADD FILTER PREDICATE"],
        ["Fila (RLS)", "Semantic model", "Roles con expresión DAX (por ejemplo, [Email] = USERPRINCIPALNAME())"],
        ["Fila (RLS)", "OneLake security (lakehouse)", "Rol de OneLake con una regla de filas sobre una tabla"],
        ["Columna (CLS)", "Warehouse / SQL analytics endpoint", "GRANT SELECT ON tabla(col1, col2) TO usuario"],
        ["Columna", "OneLake security", "Rol de OneLake que solo expone ciertas columnas"],
        ["Objeto (OLS)", "Semantic model", "Oculta tablas o columnas a un rol (TMDL, Tabular Editor o XMLA)"],
        ["Archivo / carpeta", "OneLake security", "Roles de acceso a datos sobre carpetas de Files o tablas de Tables"],
        ["Enmascarado (DDM)", "Warehouse / SQL analytics endpoint", "ALTER TABLE ... ALTER COLUMN ... ADD MASKED WITH (FUNCTION = 'email()')"]
      ] },
      { code: "CREATE FUNCTION Security.fn_region(@Region AS VARCHAR(20))\nRETURNS TABLE WITH SCHEMABINDING AS\nRETURN SELECT 1 AS ok WHERE @Region = USER_NAME() OR USER_NAME() = 'jefe@contoso.com';\nGO\nCREATE SECURITY POLICY RegionFilter\nADD FILTER PREDICATE Security.fn_region(Region) ON dbo.Ventas\nWITH (STATE = ON);" },
      { tip: "Diferencia clave: los roles de OneLake security solo restringen a Viewers y a usuarios con permisos a nivel de item (Admin, Member y Contributor conservan el acceso por su permiso Write). En cambio, las security policies de RLS del warehouse se aplican a todos los usuarios, incluidos los dbo; si Admin, Member o Contributor deben ver todas las filas, el predicado tiene que permitirlo." },
      { tip: "En un semantic model Direct Lake on SQL analytics endpoint, la RLS, la OLS o la DDM definidas en el endpoint hacen que las consultas pasen a DirectQuery (fallback)." }
    ] },
    { t: "Etiquetas de sensibilidad y endorsement", c: [
      "Las sensitivity labels vienen de Microsoft Purview Information Protection. Se aplican a items de Fabric y Power BI desde la cabecera o la configuración del item.",
      { ul: [
        "Herencia aguas abajo: una etiqueta en un semantic model se propaga a informes y paneles creados a partir de él, y a los archivos exportados (Excel, PDF, PowerPoint).",
        "Política de etiqueta por defecto y obligatoria (default/mandatory label policy): las configura el administrador para que los items nuevos tengan siempre etiqueta.",
        "Las etiquetas protegidas (con cifrado) restringen exportar y abrir archivos fuera de la organización."
      ] },
      "Endorsement marca los items fiables para que se reutilicen; aparece como badge en el OneLake catalog y en las búsquedas:",
      { tabla: [
        ["Badge", "Significado", "Quién puede aplicarlo"],
        ["Promoted", "El creador lo considera listo para compartir y reutilizar", "Cualquier usuario con permiso de escritura en el item"],
        ["Certified", "Un revisor autorizado confirma que cumple los estándares de calidad de la organización", "Usuarios autorizados por el administrador de Fabric"],
        ["Master data", "Fuente de verdad para datos maestros (clientes, productos…)", "Usuarios autorizados por el administrador de Fabric"]
      ] }
    ] },
    { t: "Análisis de impacto y linaje", c: [
      "Antes de modificar o eliminar un item del que dependen otros, abre Impact analysis desde el item o desde la vista de linaje.",
      { ul: [
        "Muestra los items dependientes directos e indirectos, en qué workspaces están y cuántas vistas tienen.",
        "Permite notificar a los contactos de los items afectados.",
        "La lineage view del workspace muestra el flujo origen → lakehouse/warehouse → semantic model → informe."
      ] },
      { tip: "Pregunta típica: vas a cambiar el esquema de una tabla de un lakehouse y quieres saber qué semantic models e informes se ven afectados → impact analysis." }
    ] },
    { t: "Activos reutilizables: .pbit, .pbids y semantic models compartidos", c: [
      { tabla: [
        ["Activo", "Qué contiene", "Cuándo usarlo"],
        [".pbit", "Informe, modelo, consultas de Power Query y parámetros, sin datos", "Estandarizar informes: cada usuario abre la plantilla y carga sus datos."],
        [".pbids", "Archivo JSON con la definición de la conexión a un origen", "Que los autores empiecen con la conexión correcta (servidor, base) sin configurarla."],
        ["Semantic model compartido", "Un modelo publicado que otros usan con conexión dinámica", "Una única versión de la verdad: los informes en otros workspaces se conectan al mismo modelo."]
      ] },
      { code: "{\n  \"version\": \"0.1\",\n  \"connections\": [\n    { \"details\": { \"protocol\": \"tds\", \"address\": { \"server\": \"miservidor.database.windows.net\", \"database\": \"Ventas\" } },\n      \"mode\": \"DirectQuery\" }\n  ]\n}" },
      { tip: "Para crear informes sobre un semantic model compartido de otro workspace, el usuario necesita permiso Build sobre ese modelo." }
    ] }
  ]
},

{
  id: "mx2", ruta: "Complementos de la guía de estudio", titulo: "Obtener datos: conexiones, OneLake catalog, Real-Time hub y OneLake integration (complemento)",
  url: "https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-data-store",
  objetivos: [
    "Crear conexiones y elegir gateway cuando el origen no es accesible desde la nube.",
    "Descubrir datos con el OneLake catalog y el Real-Time hub.",
    "Elegir entre copiar (pipeline, copy job, dataflow, notebook), replicar (mirroring) o acceder sin copiar (shortcut).",
    "Elegir almacén e implementar OneLake integration para Eventhouse y semantic models."
  ],
  habilidades: ["s3.1", "s3.2", "s3.3", "s3.4", "s3.5"],
  unidades: [
    { t: "Conexiones de datos", c: [
      "Las conexiones guardan cómo llegar a un origen (dirección, autenticación, nivel de privacidad) y se reutilizan en pipelines, dataflows, copy jobs y semantic models. Se gestionan en Settings → Manage connections and gateways.",
      { ul: [
        "Orígenes en la nube públicos: conexión en la nube directa.",
        "Orígenes locales (SQL Server en tu red, archivos de un servidor): on-premises data gateway.",
        "Orígenes en una red virtual de Azure o con endpoints privados: VNet data gateway.",
        "Las conexiones se comparten con usuarios concretos (User, User with resharing, Owner)."
      ] }
    ] },
    { t: "Descubrir datos: OneLake catalog y Real-Time hub", c: [
      { tabla: [
        ["Herramienta", "Para qué", "Detalles"],
        ["OneLake catalog", "Encontrar, explorar, gobernar y proteger items de Fabric", "Pestañas Explore, Govern y Secure; filtros por tipo, dominio, endorsement y etiquetas; página de detalles con linaje y vista previa."],
        ["Real-Time hub", "Encontrar y conectar datos en movimiento", "Lista eventstreams y tablas KQL a las que tienes acceso, eventos de Azure (Blob Storage…) y eventos de Fabric (jobs, items de workspace, OneLake)."]
      ] },
      { tip: "Datos en reposo (lakehouses, warehouses, semantic models) → OneLake catalog. Flujos de eventos y streaming → Real-Time hub." }
    ] },
    { t: "Ingerir o acceder a los datos", c: [
      { tabla: [
        ["Opción", "Copia datos", "Úsala cuando"],
        ["Shortcut", "No", "Quieres leer datos de otro lakehouse, ADLS Gen2, S3, GCS, Dataverse… sin moverlos."],
        ["Mirroring", "Réplica gestionada", "Quieres una réplica casi en tiempo real de una base operacional (Azure SQL, Cosmos DB, Snowflake, Databricks…) en OneLake."],
        ["Copy job", "Sí", "Copia sencilla, completa o incremental (incluido CDC), sin construir un pipeline."],
        ["Pipeline (actividad Copy)", "Sí", "Copia a escala con orquestación, dependencias y programación."],
        ["Dataflow Gen2", "Sí", "Ingesta con transformaciones low-code en Power Query hacia lakehouse, warehouse, etc."],
        ["Notebook", "Sí", "Ingesta y transformación con código (PySpark, Spark SQL)."],
        ["COPY INTO / CTAS", "Sí", "Carga en el warehouse con T-SQL desde archivos o desde otras tablas."]
      ] },
      { code: "COPY INTO dbo.Ventas\nFROM 'https://cuenta.blob.core.windows.net/datos/ventas/*.parquet'\nWITH (FILE_TYPE = 'PARQUET');" }
    ] },
    { t: "Elegir el almacén de datos", c: [
      { tabla: [
        ["Almacén", "Perfil", "Lenguaje principal", "Escritura"],
        ["Lakehouse", "Ingenieros de datos; datos estructurados y no estructurados", "Spark (PySpark, Spark SQL)", "Spark; el SQL analytics endpoint es de solo lectura"],
        ["Warehouse", "Desarrolladores SQL; modelo relacional", "T-SQL", "DDL y DML completos, transacciones multi-tabla"],
        ["Eventhouse (KQL database)", "Datos de eventos, logs y series temporales", "KQL", "Ingesta en streaming o por lotes"],
        ["SQL database", "Cargas transaccionales (OLTP)", "T-SQL", "Completa; se replica a OneLake"]
      ] },
      { tip: "Equipo SQL que necesita actualizar tablas con transacciones → Warehouse. Archivos variados y Spark → Lakehouse. Telemetría con consultas por ventanas de tiempo → Eventhouse." }
    ] },
    { t: "OneLake integration para Eventhouse y semantic models", c: [
      { ul: [
        "Eventhouse: al activar OneLake availability en una KQL database o en una tabla, se crea una copia lógica de los datos en formato Delta en OneLake. Así los leen Direct Lake, lakehouse (shortcut), warehouse y notebooks sin duplicar la ingesta.",
        "Con OneLake availability activa no puedes renombrar tablas, cambiar el tipo de una columna, aplicar RLS a las tablas ni hacer delete/truncate/purge; añadir o quitar columnas sí está permitido. Para esas tareas se desactiva, se hace el cambio y se vuelve a activar.",
        "Semantic models (Import): OneLake integration escribe automáticamente las tablas importadas como tablas Delta en OneLake. Se puede crear un shortcut a esas tablas desde un lakehouse y consultarlas con T-SQL, Spark o Python.",
        "Para acceder a la carpeta del modelo y crear shortcuts hacen falta permisos de contribuidor en el modelo (lectura, escritura y explorar)."
      ] },
      { tip: "Datos de un Eventhouse que quieres usar en un semantic model Direct Lake → activa OneLake availability en la KQL database." }
    ] }
  ]
},

{
  id: "mx3", ruta: "Complementos de la guía de estudio", titulo: "Consultar y analizar datos con Visual query editor, SQL, KQL y DAX (complemento)",
  url: "https://learn.microsoft.com/en-us/kusto/query/?view=microsoft-fabric",
  objetivos: [
    "Seleccionar, filtrar y agregar datos con el visual query editor, T-SQL, KQL y DAX.",
    "Reconocer la sintaxis equivalente entre los cuatro lenguajes o herramientas."
  ],
  habilidades: ["s4.4", "s4.5", "s4.7", "s4.9", "s5.1", "s5.2", "s5.3", "s5.4"],
  unidades: [
    { t: "Visual query editor", c: [
      "Disponible en el warehouse y en el SQL analytics endpoint del lakehouse. Arrastras tablas al lienzo y aplicas pasos como en Power Query: elegir columnas, filtrar filas, Group by, Merge queries, Append.",
      { ul: [
        "Puedes ver el SQL generado, guardar la consulta como vista o descargar el resultado en Excel.",
        "Es de solo lectura: sirve para SELECT, no para INSERT/UPDATE/DELETE ni para crear tablas.",
        "Útil para usuarios que no escriben SQL o para prototipar consultas."
      ] }
    ] },
    { t: "SQL: seleccionar, filtrar y agregar", c: [
      { code: "SELECT TOP 10 c.Region, YEAR(v.Fecha) AS Anio, SUM(v.Importe) AS Ventas, COUNT(*) AS Pedidos\nFROM dbo.FactVentas AS v\nJOIN dbo.DimCliente AS c ON c.ClienteKey = v.ClienteKey\nWHERE v.Fecha >= '2026-01-01' AND v.Estado <> 'Anulado'\nGROUP BY c.Region, YEAR(v.Fecha)\nHAVING SUM(v.Importe) > 10000\nORDER BY Ventas DESC;" },
      { ul: [
        "WHERE filtra filas antes de agregar; HAVING filtra grupos después de agregar.",
        "Funciones de ventana: ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...) para quitar duplicados o rankear; SUM() OVER para acumulados.",
        "Consultas entre items del mismo workspace: SELECT * FROM MiLakehouse.dbo.Clientes desde el warehouse (nombre de tres partes)."
      ] },
      { code: "-- Quitar duplicados conservando la fila más reciente\nWITH d AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY ClienteID ORDER BY FechaAlta DESC) AS rn\n  FROM stg.Clientes)\nSELECT * FROM d WHERE rn = 1;" }
    ] },
    { t: "KQL: seleccionar, filtrar y agregar", c: [
      "Una consulta KQL empieza por el nombre de la tabla y encadena operadores con la barra vertical (|). Cada operador recibe la tabla del anterior.",
      { tabla: [
        ["Necesidad", "KQL", "Equivalente SQL"],
        ["Filtrar filas", "where Estado == \"OK\"", "WHERE"],
        ["Elegir columnas", "project Fecha, Ciudad, Valor", "SELECT col1, col2"],
        ["Columna calculada", "extend Total = Precio * Cantidad", "SELECT ..., expr AS Total"],
        ["Agregar", "summarize Ventas = sum(Total) by Ciudad", "GROUP BY"],
        ["Agrupar por tiempo", "summarize count() by bin(Timestamp, 1h)", "GROUP BY DATEPART..."],
        ["Primeras N ordenadas", "top 10 by Ventas desc", "TOP 10 ... ORDER BY"],
        ["Muestra sin orden", "take 100", "TOP 100"],
        ["Ordenar", "sort by Ventas desc", "ORDER BY"],
        ["Distintos", "distinct Ciudad", "SELECT DISTINCT"],
        ["Unir", "join kind=inner (Clientes) on ClienteID", "JOIN"]
      ] },
      { code: "Ventas\n| where Timestamp > ago(7d) and Pais == \"VE\"\n| extend Total = Precio * Cantidad\n| summarize Ventas = sum(Total), Pedidos = count() by Ciudad, bin(Timestamp, 1d)\n| top 10 by Ventas desc" },
      { tip: "En KQL los nombres y los operadores distinguen mayúsculas y minúsculas; == compara exacto y =~ ignora mayúsculas. contains busca subcadenas y has busca términos completos (más rápido)." },
      "Las consultas se escriben en un KQL queryset (puede apuntar a varias bases) o en la KQL database del Eventhouse. Las stored functions y las materialized views guardan lógica y agregaciones reutilizables."
    ] },
    { t: "DAX como lenguaje de consulta", c: [
      "Toda consulta DAX empieza por EVALUATE y devuelve una tabla. Se ejecuta en la DAX query view de Power BI Desktop, en DAX Studio o por el endpoint XMLA.",
      { code: "DEFINE\n  MEASURE FactVentas[Ventas] = SUM(FactVentas[Importe])\nEVALUATE\n  SUMMARIZECOLUMNS(\n    DimCliente[Region],\n    DimFecha[Anio],\n    TREATAS({\"Andes\", \"Centro\"}, DimCliente[Region]),\n    \"Ventas\", [Ventas],\n    \"Pedidos\", COUNTROWS(FactVentas)\n  )\nORDER BY [Ventas] DESC" },
      { ul: [
        "Seleccionar: EVALUATE 'Tabla' o SELECTCOLUMNS.",
        "Filtrar: FILTER, CALCULATETABLE, argumentos de filtro de SUMMARIZECOLUMNS (TREATAS, KEEPFILTERS).",
        "Agregar: SUMMARIZECOLUMNS con medidas o expresiones; TOPN para las primeras N filas."
      ] }
    ] },
    { t: "Desnormalizar, agregar, limpiar y filtrar en el día a día", c: [
      { tabla: [
        ["Tarea", "T-SQL", "PySpark", "Power Query"],
        ["Desnormalizar", "JOIN de la dimensión con sus subtablas", "df.join(...)", "Merge queries + Expand"],
        ["Agregar", "GROUP BY", "groupBy().agg()", "Group by"],
        ["Duplicados", "DISTINCT / ROW_NUMBER", "dropDuplicates()", "Remove duplicates"],
        ["Nulos", "COALESCE / ISNULL", "fillna() / dropna()", "Replace values / Fill down"],
        ["Tipos", "CAST / CONVERT", "col().cast()", "Change type"],
        ["Filtrar", "WHERE", "filter() / where()", "Filter rows"]
      ] }
    ] }
  ]
},

{
  id: "mx4", ruta: "Complementos de la guía de estudio", titulo: "Modelos semánticos avanzados y Direct Lake (complemento)",
  url: "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
  objetivos: [
    "Elegir modo de almacenamiento y configurar Direct Lake: framing, actualizaciones automáticas y fallback.",
    "Elegir entre Direct Lake on OneLake y Direct Lake on SQL analytics endpoints.",
    "Implementar relaciones, DAX avanzado, calculation groups, formato grande, modelos compuestos e incremental refresh."
  ],
  habilidades: ["s6.1", "s6.3", "s6.4", "s6.5", "s6.6", "s6.7", "s7.1", "s7.2", "s7.3", "s7.4", "s7.5"],
  unidades: [
    { t: "Modos de almacenamiento", c: [
      { tabla: [
        ["Modo", "Motor", "Datos", "Cuándo"],
        ["Import", "VertiPaq", "Copia en memoria; requiere refresco", "Rendimiento máximo, cualquier conector, transformaciones en Power Query."],
        ["DirectQuery", "Consulta al origen", "No se copian", "Datos muy volátiles o que no pueden salir del origen."],
        ["Dual", "VertiPaq o DirectQuery", "Ambas", "Dimensiones de modelos compuestos que se relacionan con tablas Import y DirectQuery."],
        ["Direct Lake", "VertiPaq", "Tablas Delta de OneLake; el refresco solo actualiza metadatos", "Grandes volúmenes ya preparados en OneLake (capa gold)."]
      ] },
      { tip: "Direct Lake requiere capacidad de Fabric (SKU F). Import y DirectQuery funcionan con cualquier licencia." }
    ] },
    { t: "Direct Lake: framing, automatic updates y fallback", c: [
      { ul: [
        "Framing: es lo que hace un refresco en Direct Lake. Analiza los metadatos de la última versión de las tablas Delta y actualiza las referencias a los archivos de OneLake. Tarda segundos y no copia datos.",
        "Keep your Direct Lake data up to date (automatic updates): activado por defecto en la sección Refresh de la configuración del modelo. Hace framing automáticamente cuando detecta cambios en las tablas Delta. Desactívalo si necesitas controlar cuándo se ven los datos nuevos (por ejemplo, tras terminar todo el ETL) y refresca de forma programada o desde un pipeline.",
        "Transcoding: las columnas se cargan en memoria bajo demanda la primera vez que una consulta las usa, y pueden expulsarse por presión de memoria.",
        "DirectQuery fallback: solo existe en Direct Lake on SQL analytics endpoints. La consulta pasa a DirectQuery contra el endpoint cuando la tabla es una vista SQL, cuando hay RLS, OLS o DDM definidas en el endpoint, o cuando se superan los límites (guardrails) de la SKU.",
        "Una sola tabla que supere un guardrail (archivos Parquet, row groups o filas por tabla según la SKU) impide Direct Lake en todo el modelo.",
        "La propiedad DirectLakeBehavior (solo aplica a Direct Lake on SQL analytics endpoints) controla la fallback: Automatic (por defecto: si no se cumplen las condiciones, pasa a DirectQuery en silencio; recomendado en producción), DirectLakeOnly (la consulta falla con error; útil en desarrollo para detectar problemas) y DirectQueryOnly (siempre DirectQuery; para medir el rendimiento de la fallback). Se cambia en el panel Properties del modelo en la Model view, o con TOM/TMSL."
      ] },
      { code: "// Desactivar la fallback a DirectQuery (TOM)\ndatabase.Model.DirectLakeBehavior = DirectLakeBehavior.DirectLakeOnly;\ndatabase.Model.SaveChanges();\n\n-- Diagnosticar qué tablas hacen fallback y por qué (DAX)\nEVALUATE TABLETRAITS()" },
      { tip: "Las consultas lentas en un modelo Direct Lake on SQL que usa vistas o seguridad SQL suelen deberse a la fallback. Revisa la columna [DirectLakeFallbackInfo] de TABLETRAITS()." }
    ] },
    { t: "Direct Lake on OneLake vs. Direct Lake on SQL analytics endpoints", c: [
      { tabla: [
        ["Aspecto", "Direct Lake on OneLake", "Direct Lake on SQL analytics endpoints"],
        ["Fuentes", "Uno o varios items de Fabric con tablas Delta (también por shortcuts)", "Una sola fuente con SQL analytics endpoint"],
        ["Fallback a DirectQuery", "Nunca", "Sí (vistas SQL, seguridad SQL, guardrails)"],
        ["Vistas SQL del endpoint", "No", "Sí, pero siempre por fallback"],
        ["Modelo compuesto", "Sí, con tablas Import (web modeling) y DirectQuery (herramientas XMLA)", "No mezcla con DirectQuery ni Dual en el mismo modelo"],
        ["Seguridad SQL (RLS/OLS/CLS del endpoint)", "No se usa; usa OneLake security y la seguridad del modelo", "Se respeta, con fallback o errores si falta permiso"],
        ["KQL database / Cosmos DB en Fabric", "Sí (KQL con OneLake availability)", "No"]
      ] },
      { tip: "Microsoft recomienda Direct Lake on OneLake para los modelos nuevos. Elige Direct Lake on SQL si necesitas vistas SQL o la seguridad granular definida en el SQL analytics endpoint." }
    ] },
    { t: "Relaciones y DAX avanzado", c: [
      { ul: [
        "Tabla puente: resuelve muchos a muchos (por ejemplo, Cuentas ↔ Clientes) con dos relaciones 1:* hacia la puente. Puede requerir filtro bidireccional desde la puente o CROSSFILTER en la medida.",
        "Relación varios a varios nativa: entre tablas de distinta granularidad (por ejemplo, Ventas a nivel día y Presupuesto a nivel mes por categoría).",
        "Relaciones inactivas: un rol de fecha alternativo (fecha de envío) se activa en una medida con USERELATIONSHIP.",
        "Variables (VAR/RETURN): evitan evaluar varias veces la misma expresión y facilitan la depuración.",
        "Iteradores (SUMX, AVERAGEX, MAXX, RANKX) evalúan fila a fila; filtrado (CALCULATE, FILTER, ALL, REMOVEFILTERS, KEEPFILTERS); ventana (WINDOW, OFFSET, INDEX, RANK); información (ISBLANK, ISINSCOPE, HASONEVALUE, SELECTEDVALUE, ISFILTERED)."
      ] },
      { code: "Margen % =\nVAR Ventas = [Ventas]\nVAR Costo = SUMX(FactVentas, FactVentas[Cantidad] * RELATED(DimProducto[Costo]))\nRETURN DIVIDE(Ventas - Costo, Ventas)\n\nVentas mes anterior =\nCALCULATE([Ventas], OFFSET(-1, ALLSELECTED(DimFecha[AnioMes]), ORDERBY(DimFecha[AnioMes])))" }
    ] },
    { t: "Calculation groups, dynamic format strings y field parameters", c: [
      { ul: [
        "Calculation group: tabla con calculation items que reescriben cualquier medida con SELECTEDMEASURE() (YTD, año anterior, variación). Se crea en la Model view de Power BI Desktop, en TMDL o con Tabular Editor. Desactiva las medidas implícitas del modelo.",
        "Dynamic format string: expresión DAX que devuelve el formato de una medida (o de un calculation item) según el contexto, por ejemplo moneda según el país.",
        "Field parameter: tabla generada (Modeling → New parameter → Fields) para que el usuario elija desde un segmentador qué medidas o columnas muestra un visual."
      ] },
      { code: "-- Calculation item 'YTD'\nCALCULATE(SELECTEDMEASURE(), DATESYTD(DimFecha[Fecha]))\n\n-- Dynamic format string del item 'Variación %'\n\"0.0%\"" }
    ] },
    { t: "Formato grande y modelos compuestos", c: [
      { ul: [
        "Large semantic model storage format: sin él, un modelo tiene un límite de 1 GB en el servicio; con él, el límite es el de la capacidad (o el máximo fijado por el administrador). Mejora además el rendimiento de escritura por XMLA, así que conviene activarlo si usas herramientas XMLA. Se activa en la configuración del modelo o como formato por defecto del workspace (Settings → Premium → Default storage format).",
        "La carga desde Power BI Desktop sigue limitada a 10 GB: el modelo crece en el servicio con refrescos (por ejemplo, con incremental refresh).",
        "Modelo compuesto: mezcla tablas Import, DirectQuery, Dual (y Direct Lake on OneLake con Import). Las relaciones entre tablas de distintos grupos de origen son limitadas.",
        "DirectQuery a semantic models de Power BI: extiende un modelo publicado con tablas o medidas propias sin modificar el original.",
        "Agregaciones definidas por el usuario: una tabla Import de resumen responde las consultas agregadas y la tabla de detalle queda en DirectQuery."
      ] }
    ] },
    { t: "Rendimiento de consultas, visuales y DAX", c: [
      { ul: [
        "Performance Analyzer (Power BI Desktop): tiempo de consulta DAX, de visual y otros por cada visual; copia la consulta para analizarla en DAX query view o DAX Studio.",
        "Reducir el modelo: quitar columnas y filas que no se usan, reducir la cardinalidad (separar fecha y hora, redondear decimales), desactivar Auto date/time, preferir medidas a columnas calculadas.",
        "Informes: menos visuales por página, evitar tablas con miles de filas, limitar segmentadores y filtros de alta cardinalidad.",
        "DAX: usar variables; filtrar columnas en CALCULATE en lugar de FILTER sobre toda la tabla; DIVIDE en vez de /; COUNTROWS en vez de COUNT; evitar IFERROR/ISERROR innecesarios.",
        "Direct Lake: tablas Delta optimizadas (V-Order, pocos archivos grandes y row groups grandes) mejoran el transcoding y las consultas."
      ] },
      { code: "-- Mejor\nVentas Rojas = CALCULATE([Ventas], DimProducto[Color] = \"Rojo\")\n-- Peor (itera toda la tabla)\nVentas Rojas = CALCULATE([Ventas], FILTER(DimProducto, DimProducto[Color] = \"Rojo\"))" }
    ] },
    { t: "Incremental refresh", c: [
      { ul: [
        "Crea los parámetros RangeStart y RangeEnd (tipo Date/Time; los nombres son obligatorios) y filtra la tabla en Power Query: Fecha >= RangeStart y Fecha < RangeEnd (uno de los dos con igualdad, para no duplicar filas).",
        "Define la política: archivar N años y refrescar los últimos N días o meses; opcionalmente 'Detect data changes' con una columna de fecha de modificación y 'Get the latest data in real time with DirectQuery' (tabla híbrida, requiere capacidad).",
        "El servicio crea y gestiona las particiones; con el endpoint XMLA puedes refrescar particiones concretas o hacer cargas iniciales por partes.",
        "Requiere query folding para que el filtro se ejecute en el origen. No se aplica a tablas Direct Lake: allí la partición se hace en la tabla Delta."
      ] },
      { tip: "Usa >= en un extremo y < en el otro (no >= y <=) para que una fila no quede en dos particiones." }
    ] }
  ]
}

);
