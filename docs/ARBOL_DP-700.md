# Árbol completo DP-700 · Fabric Data Engineer Associate

Revisado el 22/12/2026 en Microsoft Learn (catálogo `api/catalog` + página de cada ruta y módulo).

| Dato | Valor |
|---|---|
| Examen | DP-700: Implementing Data Engineering Solutions Using Microsoft Fabric |
| Certificación | Microsoft Certified: Fabric Data Engineer Associate |
| Guía de estudio | Skills measured as of **October 19, 2026** |
| Duración | 100 minutos → simulacro de 50 preguntas en 100 min |
| Curso oficial | DP-700T00-A · 4 días · 5 rutas (rutas modificadas el 28/10/2026) |
| Práctica oficial | Nueva: AI Skills Navigator (aka.ms/DP700-PA) · Antigua (ya no se actualiza): aka.ms/DP700-LearnPA |
| Sandbox | go.microsoft.com/fwlink/?linkid=2226877 |

**Totales:** 3 dominios · 10 secciones · 54 habilidades · 5 rutas · 26 entradas de módulo = **21 módulos únicos** · **162 unidades** (21 evaluaciones, 20 ejercicios).

Códigos de módulo: **L** = Lakehouse · **R** = Real-Time Intelligence · **W** = Warehouse · **G** = Gestión del entorno · **CX** = complemento propio para lo que el curso no cubre.

**¿Por qué 5 rutas?** Es la lista oficial del curso DP-700T00-A en el catálogo de Microsoft Learn (`course.dp-700t00`): son las 5 rutas de "Prepare for the exam". Algunos módulos se repiten entre rutas; por eso 26 entradas dan 21 módulos únicos.

---

## A. Curso oficial DP-700T00-A (Teoría)

### Ruta 1 · Ingest data with Microsoft Fabric (4 módulos, todos repetidos en otras rutas)
1. Ingest Data with Dataflows Gen2 in Microsoft Fabric → ver L5 (Ruta 2)
2. Orchestrate processes and data movement with Microsoft Fabric → ver L6 (Ruta 2)
3. Use Apache Spark in Microsoft Fabric → ver L3 (Ruta 2)
4. Work with real-time data in an Eventhouse in Microsoft Fabric → ver R4 (Ruta 3)

### Ruta 2 · Implement a Lakehouse with Microsoft Fabric (7 módulos · 54 unidades)
- **L1 · Introduction to end-to-end analytics using Microsoft Fabric** (6)
  1. Introduction · 2. Explore end-to-end analytics with Microsoft Fabric · 3. Explore data teams and Microsoft Fabric · 4. Enable and use Microsoft Fabric · 5. Module assessment · 6. Summary
- **L2 · Get started with lakehouses in Microsoft Fabric** (7)
  1. Introduction · 2. Describe lakehouse features and capabilities · 3. Ingest and transform data in a lakehouse · 4. Query and analyze lakehouse data · 5. Exercise - Create a Microsoft Fabric lakehouse · 6. Module assessment · 7. Summary
- **L3 · Use Apache Spark in Microsoft Fabric** (9)
  1. Introduction · 2. Prepare to use Apache Spark · 3. Run Spark code · 4. Work with data in a Spark dataframe · 5. Work with data using Spark SQL · 6. Visualize data in a Spark notebook · 7. Exercise - Analyze data with Apache Spark · 8. Module assessment · 9. Summary
- **L4 · Work with Delta Lake tables in Microsoft Fabric** (9)
  1. Introduction · 2. Understand Delta Lake · 3. Create delta tables · 4. Optimize delta tables · 5. Work with delta tables in Spark · 6. Use delta tables with streaming data · 7. Exercise - Use delta tables in Apache Spark · 8. Module assessment · 9. Summary
- **L5 · Ingest Data with Dataflows Gen2 in Microsoft Fabric** (7)
  1. Introduction · 2. Understand Dataflows Gen2 in Microsoft Fabric · 3. Explore Dataflows Gen2 in Microsoft Fabric · 4. Integrate Dataflows Gen2 and Pipelines in Microsoft Fabric · 5. Exercise - Create and use a Dataflow Gen2 in Microsoft Fabric · 6. Module assessment · 7. Summary
- **L6 · Orchestrate processes and data movement with Microsoft Fabric** (8)
  1. Introduction · 2. Understand pipelines · 3. Use the Copy Data activity · 4. Use pipeline templates · 5. Run and monitor pipelines · 6. Exercise - Ingest data with a pipeline · 7. Module assessment · 8. Summary
- **L7 · Organize a Fabric lakehouse using medallion architecture design** (8)
  1. Introduction · 2. Describe medallion architecture · 3. Plan a medallion architecture in Fabric · 4. Query and report on data in your Fabric lakehouse · 5. Secure and govern your medallion lakehouse · 6. Exercise - Organize your Fabric lakehouse using a medallion architecture · 7. Module assessment · 8. Summary

### Ruta 3 · Implement Real-Time Intelligence with Microsoft Fabric (5 módulos · 38 unidades)
- **R1 · Get started with Real-Time Intelligence in Microsoft Fabric** (10)
  1. Introduction · 2. What is real-time data analytics? · 3. Real-Time Intelligence in Microsoft Fabric · 4. Ingest and transform real-time data · 5. Store and query real-time data · 6. Visualize real-time data · 7. Automate actions · 8. Exercise - Get started with Real-Time Intelligence in Microsoft Fabric · 9. Module assessment · 10. Summary
- **R2 · Use Eventstream in Microsoft Fabric** (7)
  1. Introduction · 2. Components of Eventstream · 3. Eventstream sources and destinations · 4. Eventstream transformations · 5. Exercise - Ingest real-time data with Eventstream in Microsoft Fabric · 6. Module assessment · 7. Summary
- **R3 · Work with real-time data in an Eventhouse in Microsoft Fabric** (7)
  1. Introduction · 2. Get started with an Eventhouse · 3. Use KQL effectively · 4. Materialized views and stored functions · 5. Exercise - Work with data in an Eventhouse · 6. Module assessment · 7. Summary
- **R4 · Create Real-Time Dashboards with Microsoft Fabric** (7)
  1. Introduction · 2. Get started with real-time dashboards · 3. Organize and filter dashboard data · 4. Dashboard management and optimization · 5. Exercise - Get started with real-time dashboards · 6. Module assessment · 7. Summary
- **R5 · Use Activator in Microsoft Fabric** (7)
  1. Introduction · 2. Configure Activator for your data · 3. Create rules in Activator · 4. Configure actions in Activator · 5. Exercise - Use Activator in Fabric · 6. Module assessment · 7. Summary

> Nota: el módulo de Eventhouse de la Ruta 1 es el mismo R3.

### Ruta 4 · Implement a data warehouse with Microsoft Fabric (7 módulos; L1 repetido · 48 unidades propias)
- L1 · Introduction to end-to-end analytics… (repetido de la Ruta 2)
- **W1 · Get started with data warehouses in Microsoft Fabric** (9)
  1. Introduction · 2. Understand data warehouses · 3. Understand data warehouses in Fabric · 4. Query and transform data · 5. Model data in a warehouse · 6. Secure and monitor a warehouse · 7. Exercise - Create and query a warehouse · 8. Module assessment · 9. Summary
- **W2 · Load data into a Microsoft Fabric data warehouse** (8)
  1. Introduction · 2. Explore data load strategies · 3. Use data pipelines to load a warehouse · 4. Load data using T-SQL · 5. Load and transform data with Dataflow Gen2 · 6. Exercise: Load data into a warehouse · 7. Module assessment · 8. Summary
- **W3 · Query a data warehouse in Microsoft Fabric** (8)
  1. Introduction · 2. Query data · 3. Use the SQL query editor · 4. Explore the visual query editor · 5. Use client tools to query a warehouse · 6. Exercise: Query a data warehouse in Microsoft Fabric · 7. Module assessment · 8. Summary
- **W4 · Get started with Copilot in Microsoft Fabric for Data Warehouse** (8)
  1. Introduction · 2. Use Copilot code completion… · 3. Use Copilot chat… · 4. Use Copilot quick actions… · 5. Review best practices using Copilot… · 6. Exercise - Use Copilot in Microsoft Fabric data warehouse · 7. Module assessment · 8. Summary
- **W5 · Monitor a Microsoft Fabric data warehouse** (7)
  1. Introduction · 2. Monitor capacity metrics · 3. Monitor current activity · 4. Monitor queries · 5. Exercise - Monitor a data warehouse in Microsoft Fabric · 6. Module assessment · 7. Summary
- **W6 · Secure a Microsoft Fabric data warehouse** (8)
  1. Introduction · 2. Explore dynamic data masking · 3. Implement row-level security · 4. Implement column-level security · 5. Configure SQL granular permissions using T-SQL · 6. Exercise: Secure a warehouse in Microsoft Fabric · 7. Module assessment · 8. Summary

### Ruta 5 · Manage a Microsoft Fabric environment (3 módulos · 22 unidades)
- **G1 · Implement continuous integration and continuous delivery (CI/CD) in Microsoft Fabric** (8)
  1. Introduction · 2. Understand Continuous Integration and Continuous Delivery (CI/CD) · 3. Implement version control and Git integration · 4. Implement deployment pipelines · 5. Automate CI/CD using Fabric APIs · 6. Exercise: Implement deployment pipelines in Microsoft Fabric · 7. Module assessment · 8. Summary
- **G2 · Monitor activities in Microsoft Fabric** (7)
  1. Introduction · 2. Understand monitoring · 3. Use the Microsoft Fabric monitoring hub · 4. Respond to Fabric events with Activator · 5. Exercise - Monitor Fabric activity in the monitoring hub · 6. Module assessment · 7. Summary
- **G3 · Secure data access in Microsoft Fabric** (7)
  1. Introduction · 2. Understand the Fabric security model · 3. Configure workspace and item permissions · 4. Apply granular permissions · 5. Exercise: Secure data access in Microsoft Fabric · 6. Module assessment · 7. Summary

---

## B. Temario oficial (54 habilidades) y qué módulo las cubre

Cobertura: ✅ el curso la cubre · ⚠️ la cubre a medias · ❌ el curso no la cubre → va a un complemento **CX**.

### Dominio 1 · Implement and manage an analytics solution (30–35%)
**s1 · Configure Microsoft Fabric workspace settings**
- s1.1 Configure Spark workspace settings — ⚠️ L3 (u2) → CX1
- s1.2 Configure domain workspace settings — ❌ → CX1
- s1.3 Configure OneLake workspace settings — ❌ → CX1
- s1.4 Configure Apache Airflow workspace settings — ❌ → CX1

**s2 · Implement lifecycle management in Fabric**
- s2.1 Configure version control — ✅ G1 (u3)
- s2.2 Implement database projects — ❌ → CX2
- s2.3 Create and configure deployment pipelines — ✅ G1 (u4, u6)

**s3 · Configure security and governance**
- s3.1 Implement workspace-level access controls — ✅ G3 (u3)
- s3.2 Implement item-level access controls — ✅ G3 (u3)
- s3.3 Implement row-level, column-level, object-level, and folder/file-level access controls — ✅ W6 (u3–u5), G3 (u4) · ⚠️ folder/file → CX3
- s3.4 Implement dynamic data masking — ✅ W6 (u2)
- s3.5 Apply sensitivity labels to items — ⚠️ L7 (u5) → CX3
- s3.6 Endorse items — ⚠️ L7 (u5) → CX3
- s3.7 Implement and use Microsoft Fabric audit logs — ❌ → CX3
- s3.8 Configure and implement OneLake security — ⚠️ G3 (u4) → CX3

**s4 · Orchestrate processes**
- s4.1 Choose between Dataflow gen 2, a pipeline and a notebook — ⚠️ L5, L6 → CX4
- s4.2 Design and implement schedules and event-based triggers — ⚠️ L6 (u5) → CX4
- s4.3 Implement orchestration patterns with notebooks and pipelines, including parameters and dynamic expressions — ⚠️ L6 → CX4

### Dominio 2 · Ingest and transform data (30–35%)
**s5 · Design and implement loading patterns**
- s5.1 Design and implement full and incremental data loads — ⚠️ W2 (u2) → CX5
- s5.2 Prepare data for loading into a dimensional model — ⚠️ W1 (u5), L7 → CX5
- s5.3 Design and implement a loading pattern for streaming data — ⚠️ L4 (u6), R1, R2 → CX7

**s6 · Ingest and transform batch data**
- s6.1 Choose an appropriate data store — ⚠️ L1, W1 (u3) → CX4
- s6.2 Choose between Dataflows Gen2, notebooks, KQL, and T-SQL for data transformation — ⚠️ L3, L5, W3, R3 → CX4
- s6.3 Create and manage OneLake shortcuts — ⚠️ L2 (u3) → CX6
- s6.4 Implement mirroring — ❌ → CX6
- s6.5 Ingest data by using pipelines — ✅ L6 (u3, u6), W2 (u3)
- s6.6 Transform data by using PySpark, SQL, and KQL — ✅ L3, W3, R3
- s6.7 Denormalize data — ⚠️ L7, W1 (u5) → CX5
- s6.8 Group and aggregate data — ✅ L3 (u4, u5), W3 (u2), R3 (u3)
- s6.9 Handle duplicate, missing, and late-arriving data — ❌ → CX5

**s7 · Ingest and transform streaming data**
- s7.1 Choose an appropriate streaming engine — ✅ R1 (u3, u4)
- s7.2 Choose between native tables and OneLake shortcuts in Real-Time Intelligence — ❌ → CX6
- s7.3 Choose between Query acceleration for OneLake shortcuts and standard OneLake shortcuts in Real-Time Intelligence — ❌ → CX6
- s7.4 Process data by using Eventstream — ✅ R2
- s7.5 Process data by using Spark structured streaming — ⚠️ L4 (u6) → CX7
- s7.6 Process data by using KQL — ✅ R3, R1 (u5)
- s7.7 Create windowing functions — ⚠️ R2 (u4) → CX7

### Dominio 3 · Monitor and optimize an analytics solution (30–35%)
**s8 · Monitor Fabric items**
- s8.1 Monitor data ingestion — ✅ G2 (u3), L6 (u5)
- s8.2 Monitor data transformation — ✅ G2 (u3)
- s8.3 Monitor semantic model refresh — ❌ → CX8
- s8.4 Configure alerts — ✅ G2 (u4), R5

**s9 · Identify and resolve errors**
- s9.1 Identify and resolve pipeline errors — ⚠️ L6 (u5) → CX8
- s9.2 Identify and resolve Dataflow Gen2 errors — ❌ → CX8
- s9.3 Identify and resolve notebook errors — ❌ → CX8
- s9.4 Identify and resolve Eventhouse errors — ❌ → CX8
- s9.5 Identify and resolve Eventstream errors — ❌ → CX8
- s9.6 Identify and resolve T-SQL errors — ⚠️ W5 (u3, u4) → CX8
- s9.7 Identify and resolve OneLake shortcut errors — ❌ → CX8

**s10 · Optimize performance**
- s10.1 Optimize a Lakehouse table — ✅ L4 (u4)
- s10.2 Optimize a pipeline — ❌ → CX9
- s10.3 Optimize a data warehouse — ⚠️ W5 → CX9
- s10.4 Optimize Eventstream and Eventhouse — ⚠️ R3 (u3, u4), R4 (u4) → CX9
- s10.5 Optimize Spark performance — ❌ → CX9
- s10.6 Optimize query performance — ⚠️ W5 (u4), R3 (u3) → CX9

**Resumen de cobertura:** ✅ 16 · ⚠️ 21 · ❌ 17. El curso oficial deja sin cubrir o cubre a medias **38 de 54 habilidades**: por eso hacen falta los complementos.

---

## C. Complementos que hay que escribir 

| Código | Tema | Habilidades |
|---|---|---|
| CX1 | Ajustes del workspace: Spark (pools, environments, high concurrency, native execution engine), dominios, OneLake, Apache Airflow jobs | s1.1–s1.4 |
| CX2 | Proyectos de base de datos (SQL database projects para warehouse y SQL database) | s2.2 |
| CX3 | Gobierno: etiquetas de sensibilidad, endoso, audit logs, OneLake security (roles, carpetas y archivos) | s3.3, s3.5–s3.8 |
| CX4 | Elegir herramienta y almacén (lakehouse, warehouse, eventhouse; Dataflow Gen2, notebook, KQL, T-SQL) y orquestación: schedules, triggers por eventos, parámetros, expresiones dinámicas, notebookutils | s4.1–s4.3, s6.1, s6.2 |
| CX5 | Patrones de carga: completa vs incremental (watermark, CDC, copy job), preparación dimensional (SCD, claves subrogadas), desnormalizar, duplicados, nulos y datos tardíos | s5.1, s5.2, s6.7, s6.9 |
| CX6 | Shortcuts y mirroring: tipos de shortcut, mirroring, tablas nativas vs shortcuts en RTI, query acceleration | s6.3, s6.4, s7.2, s7.3 |
| CX7 | Streaming: Spark structured streaming, patrones de carga en streaming, funciones de ventana (tumbling, hopping, sliding, session) | s5.3, s7.5, s7.7 |
| CX8 | Monitorización y errores: refresco de modelos semánticos y errores por item (pipeline, Dataflow Gen2, notebook, Eventhouse, Eventstream, T-SQL, shortcuts) | s8.3, s9.1–s9.7 |
| CX9 | Optimización: pipeline, warehouse, Eventstream/Eventhouse, Spark (V-Order, optimize write, particiones, autotune), consultas | s10.2–s10.6 |

Cada complemento enlazará la documentación oficial que respalda cada habilidad, verificada una por una.

---

## D. Cómo se integra en el mismo repo y la misma página

- Se publica en la misma web de GitHub Pages del repo, en una sección DP-700 con su propio contenido (`data/dp700/`) y su propio progreso (`dp700.estudio.v1`). El contenido es 100% DP-700.
- Simulacro: **50 preguntas en 100 minutos**, en tercios porque los tres dominios pesan 30–35%.
- Banco: ~180 preguntas (≈60 por dominio), cada una con explicación y enlace a la documentación oficial.

## E. Orden de trabajo

1. Temario DP-700 (54 habilidades) con notas y documentación por habilidad.
2. Teoría: los 21 módulos del curso, en el orden de las 5 rutas.
3. Complementos CX1–CX9.
4. Banco de preguntas y simulacro.
5. Publicación en la web, verificación de todos los enlaces y auditoría final contra Learn.
