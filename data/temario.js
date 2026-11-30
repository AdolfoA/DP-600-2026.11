// Temario DP-600 (Skills measured as of October 19, 2026), según la guía de estudio oficial de Microsoft Learn.
// Fuente: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600 (página actualizada el 17/11/2026)
// Los textos de las habilidades están en inglés, tal como aparecen en la guía; las notas están en español.
// docs: por cada habilidad, la documentación oficial de Microsoft Learn que la cubre (todas las URL verificadas el 29/11/2026).
(function(){
const L = "https://learn.microsoft.com/en-us/";
const d = (t, p) => [t, /^https?:/.test(p) ? p : L + p];
window.TEMARIO = {
  actualizado: "2026-10-19",
  revisado: "2026-11-29",
  fuente: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
  dominios: [
    {
      id: "d1", nombre: "Maintain a data analytics solution", peso: "25–30%", pesoMedio: 27.5,
      secciones: [
        {
          id: "s1", nombre: "Implement security and governance",
          notas: [
            "Roles de workspace: Admin, Member, Contributor y Viewer. Viewer solo consume; Contributor crea y edita items pero no comparte ni gestiona accesos; Member además comparte items y añade usuarios con roles iguales o inferiores; solo Admin puede añadir o quitar Admins y eliminar el workspace.",
            "Permisos a nivel de item: al compartir un item se conceden permisos concretos sin dar acceso al workspace (por ejemplo, Read, ReadData/ReadAll para lakehouse o warehouse, Build y Reshare para semantic models).",
            "Seguridad de datos: RLS, CLS y DDM con T-SQL en el warehouse y el SQL analytics endpoint; OneLake security (roles de acceso a tablas y carpetas, con seguridad de tabla, columna y fila) para el lakehouse; RLS y OLS en el semantic model (roles en Power BI Desktop o con TMDL/XMLA).",
            "Sensitivity labels de Microsoft Purview Information Protection: se aplican a items de Fabric y Power BI y se heredan aguas abajo (por ejemplo, de un semantic model a los informes y archivos exportados).",
            "Endorsement: Promoted (cualquier usuario con permiso de escritura en el item), Certified (solo revisores autorizados por el administrador de Fabric) y Master data (fuente de verdad para datos maestros, también requiere autorización)."
          ],
          habilidades: [
            "Implement workspace-level access controls",
            "Implement item-level access controls",
            "Implement row-level, column-level, object-level, and file-level access control",
            "Apply sensitivity labels to items",
            "Endorse items"
          ],
          docs: [
            [d("Roles in workspaces in Microsoft Fabric","fabric/fundamentals/roles-workspaces"), d("Give users access to workspaces","fabric/fundamentals/give-access-workspaces"), d("Workspace roles in Fabric Data Warehouse","fabric/data-warehouse/workspace-roles"), d("Permission model","fabric/security/permission-model")],
            [d("Share items in Microsoft Fabric","fabric/fundamentals/share-items"), d("Share your warehouse and manage permissions","fabric/data-warehouse/share-warehouse-manage-permissions"), d("Semantic model permissions","power-bi/connect-data/service-datasets-permissions"), d("Manage semantic model access permissions","power-bi/connect-data/service-datasets-manage-access-permissions"), d("SQL granular permissions in Fabric Data Warehouse","fabric/data-warehouse/sql-granular-permissions")],
            [d("Row-level security in Fabric Data Warehouse","fabric/data-warehouse/row-level-security"), d("Column-level security in Fabric Data Warehouse","fabric/data-warehouse/column-level-security"), d("Dynamic data masking in Fabric Data Warehouse","fabric/data-warehouse/dynamic-data-masking"), d("OneLake security roles, permissions, and scopes","fabric/onelake/security/data-access-control-model"), d("OneLake table, column, and row-level security","fabric/onelake/security/table-column-row-security"), d("OneLake security for SQL analytics endpoints","fabric/onelake/security/sql-analytics-endpoint-onelake-security"), d("Row-level security (RLS) with Power BI","fabric/security/service-admin-row-level-security"), d("Object-level security (OLS) with Power BI","fabric/security/service-admin-object-level-security")],
            [d("Information protection in Fabric","fabric/governance/information-protection"), d("Apply sensitivity labels to Fabric items","fabric/fundamentals/apply-sensitivity-labels"), d("Sensitivity labels in Power BI","fabric/enterprise/powerbi/service-security-sensitivity-label-overview"), d("Default label policy in Power BI and Fabric","fabric/governance/sensitivity-label-default-label-policy")],
            [d("Endorsement overview","fabric/governance/endorsement-overview"), d("Endorse Fabric and Power BI items","fabric/fundamentals/endorsement-promote-certify"), d("Enable item certification","fabric/admin/endorsement-certification-enable")]
          ]
        },
        {
          id: "s2", nombre: "Maintain the analytics development lifecycle",
          notas: [
            "Git integration a nivel de workspace con Azure DevOps o GitHub: conectas el workspace a una rama y carpeta, y haces commit (workspace → Git) o update (Git → workspace). Cada item se guarda en su formato de código fuente (por ejemplo, TMDL para semantic models y PBIR para informes).",
            "Power BI Desktop project (.pbip): guarda el informe y el modelo como carpetas de texto (*.Report y *.SemanticModel) aptas para control de versiones, en lugar de un único .pbix binario.",
            "Deployment pipelines: de 2 a 10 etapas (por defecto Development → Test → Production). Las deployment rules cambian orígenes de datos y parámetros por etapa; puedes comparar el contenido antes de desplegar.",
            "Impact analysis y lineage view: antes de cambiar un lakehouse, warehouse, dataflow o semantic model, muestran qué items y workspaces dependen de él y permiten avisar a sus contactos.",
            "XMLA endpoint (lectura/escritura, requiere capacidad Fabric o Premium): despliegue y gestión de semantic models con SSMS, Tabular Editor, scripts TMSL/TMDL, particiones y refresco avanzado.",
            "Activos reutilizables: .pbit (plantilla con informe, modelo y consultas, sin datos), .pbids (archivo JSON que solo define la conexión a un origen) y semantic models compartidos (con permiso Build para crear informes en otros workspaces)."
          ],
          habilidades: [
            "Configure version control for a workspace",
            "Create and manage a Power BI Desktop project (.pbip)",
            "Create and configure deployment pipelines",
            "Perform impact analysis of downstream dependencies from lakehouses, warehouses, dataflows, and semantic models",
            "Deploy and manage semantic models by using the XMLA endpoint",
            "Create and update reusable assets, including Power BI template (.pbit) files, Power BI data source (.pbids) files, and shared semantic models"
          ],
          docs: [
            [d("Overview of Fabric Git integration","fabric/cicd/git-integration/intro-to-git-integration"), d("Get started with Git integration","fabric/cicd/git-integration/git-get-started"), d("Git integration process","fabric/cicd/git-integration/git-integration-process"), d("Git source code format","fabric/cicd/git-integration/source-code-format"), d("Introduction to CI/CD in Microsoft Fabric","fabric/cicd/cicd-overview")],
            [d("Power BI Desktop projects (PBIP)","power-bi/developer/projects/projects-overview"), d("Project semantic model folder","power-bi/developer/projects/projects-dataset"), d("Project report folder","power-bi/developer/projects/projects-report"), d("Git integration with Power BI Desktop projects","power-bi/developer/projects/projects-git"), d("Use TMDL view in Power BI","power-bi/transform-model/desktop-tmdl-view")],
            [d("Overview of Fabric deployment pipelines","fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines"), d("Get started using deployment pipelines","fabric/cicd/deployment-pipelines/get-started-with-deployment-pipelines"), d("Create deployment rules","fabric/cicd/deployment-pipelines/create-rules"), d("The deployment pipelines process","fabric/cicd/deployment-pipelines/understand-the-deployment-process"), d("Compare content before deployment","fabric/cicd/deployment-pipelines/compare-pipeline-content")],
            [d("Impact analysis","fabric/governance/impact-analysis"), d("Lineage in Fabric","fabric/governance/lineage")],
            [d("Semantic model connectivity and management with the XMLA endpoint","fabric/enterprise/powerbi/service-premium-connect-tools"), d("Troubleshoot XMLA endpoint connectivity","fabric/enterprise/powerbi/troubleshoot-xml-analysis-endpoint"), d("External tools in Power BI Desktop","power-bi/transform-model/desktop-external-tools"), d("Back up and restore semantic models","fabric/enterprise/powerbi/service-premium-backup-restore-dataset")],
            [d("Create and use report templates (.pbit)","power-bi/create-reports/desktop-templates"), d("Use PBIDS files to get data","power-bi/connect-data/desktop-data-sources#use-pbids-files-to-get-data"), d("Introduction to semantic models across workspaces","power-bi/connect-data/service-datasets-across-workspaces"), d("Build permission for shared semantic models","power-bi/connect-data/service-datasets-build-permissions"), d("Connect to semantic models (live connection)","power-bi/connect-data/desktop-report-lifecycle-datasets")]
          ]
        }
      ]
    },
    {
      id: "d2", nombre: "Prepare data", peso: "45–50%", pesoMedio: 47.5,
      secciones: [
        {
          id: "s3", nombre: "Get data",
          notas: [
            "Conexiones: se crean y gestionan en 'Manage connections and gateways'. Para orígenes locales hace falta un on-premises data gateway; para orígenes en una red virtual de Azure, un VNet data gateway.",
            "OneLake catalog: punto central para descubrir, explorar y gobernar items de Fabric (pestañas Explore, Govern y Secure). Real-Time hub: catálogo de flujos de eventos (eventstreams, tablas KQL, eventos de Azure y de Fabric).",
            "Ingerir o acceder: shortcuts (acceso sin copiar a OneLake, ADLS Gen2, S3, GCS, Dataverse…), mirroring (réplica casi en tiempo real de bases externas en OneLake), copy job, actividad Copy de pipelines, Dataflow Gen2, notebooks, COPY INTO y CTAS en el warehouse.",
            "Elegir almacén: Lakehouse (Spark y archivos, multiformato, SQL analytics endpoint de solo lectura), Warehouse (T-SQL completo, transacciones multi-tabla), Eventhouse/KQL database (datos de series temporales y streaming, KQL), SQL database (OLTP).",
            "OneLake integration: al activar 'OneLake availability' en una KQL database o tabla, sus datos se exponen como Delta en OneLake (lectura desde lakehouse, warehouse, Direct Lake o notebooks). En semantic models de Import, OneLake integration escribe las tablas importadas como Delta en OneLake."
          ],
          habilidades: [
            "Create a data connection",
            "Discover data by using OneLake catalog and Real-Time hub",
            "Ingest or access data as needed",
            "Choose between different data stores",
            "Implement OneLake integration for Eventhouse and semantic models"
          ],
          docs: [
            [d("Data source management","fabric/data-factory/data-source-management"), d("Connector overview","fabric/data-factory/connector-overview"), d("Access on-premises data sources","fabric/data-factory/how-to-access-on-premises-data"), d("Data sources in Power BI Desktop","power-bi/connect-data/desktop-data-sources")],
            [d("OneLake catalog overview","fabric/governance/onelake-catalog-overview"), d("Discover and explore items with the OneLake catalog","fabric/governance/onelake-catalog-explore"), d("Item details page","fabric/governance/onelake-catalog-item-details"), d("Introduction to the Real-Time hub","fabric/real-time-hub/real-time-hub-overview"), d("Get started with the Real-Time hub","fabric/real-time-hub/get-started-real-time-hub")],
            [d("OneLake shortcuts","fabric/onelake/onelake-shortcuts"), d("Unify data with shortcuts and mirroring","fabric/onelake/unify-data"), d("Mirroring","fabric/mirroring/overview"), d("What is Copy job","fabric/data-factory/what-is-copy-job"), d("Copy data with the copy activity","fabric/data-factory/copy-data-activity"), d("Data ingestion options for a lakehouse","fabric/data-engineering/load-data-lakehouse"), d("Ingest data into the warehouse","fabric/data-warehouse/ingest-data"), d("Dataflow Gen2 data destinations","fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings")],
            [d("Choose a data store (decision guide)","fabric/fundamentals/decision-guide-data-store"), d("Warehouse and lakehouse decision guide","fabric/fundamentals/decision-guide-lakehouse-warehouse"), d("Copy activity, dataflow, Eventstream or Spark","fabric/fundamentals/decision-guide-pipeline-dataflow-spark"), d("What is a lakehouse?","fabric/data-engineering/lakehouse-overview"), d("What is Fabric Data Warehouse?","fabric/data-warehouse/data-warehousing"), d("Eventhouse overview","fabric/real-time-intelligence/eventhouse")],
            [d("Turn on OneLake availability for an eventhouse","fabric/real-time-intelligence/event-house-onelake-availability"), d("Eventhouse endpoint for lakehouse and warehouse","fabric/real-time-intelligence/eventhouse-as-endpoint"), d("OneLake shortcuts in a KQL database","fabric/real-time-intelligence/onelake-shortcuts"), d("OneLake integration for semantic models","fabric/enterprise/powerbi/onelake-integration-overview")]
          ]
        },
        {
          id: "s4", nombre: "Transform data",
          notas: [
            "Vistas, funciones y procedimientos: en el warehouse con T-SQL completo; en el SQL analytics endpoint del lakehouse puedes crear vistas, funciones y procedimientos, pero no modificar datos (INSERT/UPDATE/DELETE). En KQL: stored functions y materialized views.",
            "Enriquecer: columnas calculadas o personalizadas (Power Query, withColumn en PySpark, columnas derivadas en T-SQL), tablas nuevas de búsqueda o de fechas, CTAS en el warehouse.",
            "Esquema en estrella: tablas de hechos (medidas numéricas y claves) y dimensiones (atributos descriptivos) con claves suplentes; SCD tipo 1 (sobrescribe) y tipo 2 (historial con fechas de vigencia e indicador de fila actual).",
            "Desnormalizar: aplanar copos de nieve (por ejemplo, Producto + Subcategoría + Categoría en una sola dimensión) para simplificar el modelo y acelerar las consultas.",
            "Agregar: GROUP BY (T-SQL), groupBy().agg() (PySpark), Group by (Power Query), summarize (KQL). Combinar: JOIN/MERGE en T-SQL, join en PySpark, Merge (unir columnas) y Append (unir filas) en Power Query.",
            "Calidad de datos: duplicados (DISTINCT, ROW_NUMBER, dropDuplicates, Remove duplicates), nulos (COALESCE/ISNULL, fillna, Replace values) y perfilado de columnas en Power Query. Tipos: CAST/CONVERT, cast() en PySpark y Change type en Power Query."
          ],
          habilidades: [
            "Create views, functions, and stored procedures",
            "Enrich data by adding new columns or tables",
            "Implement a star schema for a lakehouse or warehouse",
            "Denormalize data",
            "Aggregate data",
            "Merge or join data",
            "Identify and resolve duplicate data, missing data, or null values",
            "Convert column data types",
            "Filter data"
          ],
          docs: [
            [d("T-SQL surface area in Fabric Data Warehouse","fabric/data-warehouse/tsql-surface-area"), d("CREATE VIEW (T-SQL)","sql/t-sql/statements/create-view-transact-sql?view=fabric"), d("CREATE PROCEDURE (T-SQL)","sql/t-sql/statements/create-procedure-transact-sql?view=fabric"), d("CREATE FUNCTION (T-SQL)","sql/t-sql/statements/create-function-transact-sql"), d("What is the SQL analytics endpoint for a lakehouse?","fabric/data-engineering/lakehouse-sql-analytics-endpoint"), d("Create and manage stored functions (KQL)","fabric/real-time-intelligence/create-functions"), d("Create materialized views (KQL)","fabric/real-time-intelligence/materialized-view")],
            [d("Add a custom column (Power Query)","power-query/add-custom-column"), d("Tables in Fabric Data Warehouse","fabric/data-warehouse/tables"), d("CREATE TABLE AS SELECT (Fabric)","sql/t-sql/statements/create-table-as-select-azure-sql-data-warehouse?view=fabric"), d("extend operator (KQL)","kusto/query/extend-operator?view=microsoft-fabric"), d("How to use notebooks","fabric/data-engineering/how-to-use-notebook")],
            [d("Dimensional modeling in Fabric Data Warehouse","fabric/data-warehouse/dimensional-modeling-overview"), d("Modeling dimension tables","fabric/data-warehouse/dimensional-modeling-dimension-tables"), d("Modeling fact tables","fabric/data-warehouse/dimensional-modeling-fact-tables"), d("Load tables in a dimensional model","fabric/data-warehouse/dimensional-modeling-load-tables"), d("Medallion lakehouse architecture","fabric/onelake/onelake-medallion-lakehouse-architecture"), d("Lakehouse schemas","fabric/data-engineering/lakehouse-schemas")],
            [d("Understand star schema (normalization vs. denormalization)","power-bi/guidance/star-schema"), d("Modeling dimension tables","fabric/data-warehouse/dimensional-modeling-dimension-tables"), d("Merge queries overview (Power Query)","power-query/merge-queries-overview")],
            [d("Group by or summarize rows (Power Query)","power-query/group-by"), d("GROUP BY (T-SQL)","sql/t-sql/queries/select-group-by-transact-sql"), d("summarize operator (KQL)","kusto/query/summarize-operator?view=microsoft-fabric"), d("Aggregation functions (KQL)","kusto/query/aggregation-functions?view=microsoft-fabric"), d("Pivot columns (Power Query)","power-query/pivot-columns"), d("Unpivot columns (Power Query)","power-query/unpivot-column")],
            [d("Merge queries overview (Power Query)","power-query/merge-queries-overview"), d("Append queries (Power Query)","power-query/append-queries"), d("FROM clause plus JOIN, APPLY, PIVOT (T-SQL)","sql/t-sql/queries/from-transact-sql"), d("MERGE (T-SQL)","sql/t-sql/statements/merge-transact-sql"), d("join operator (KQL)","kusto/query/join-operator?view=microsoft-fabric")],
            [d("Working with duplicate values (Power Query)","power-query/working-with-duplicates"), d("Replace values and errors (Power Query)","power-query/replace-values"), d("Dealing with errors (Power Query)","power-query/dealing-with-errors"), d("Fill values in a column (Power Query)","power-query/fill-values-column"), d("Data profiling tools (Power Query)","power-query/data-profiling-tools")],
            [d("Data types in Power Query","power-query/data-types"), d("Data types in Fabric Data Warehouse","fabric/data-warehouse/data-types"), d("CAST and CONVERT (T-SQL)","sql/t-sql/functions/cast-and-convert-transact-sql")],
            [d("Filter by values in a column (Power Query)","power-query/filter-values"), d("Filter a table by row position (Power Query)","power-query/filter-row-position"), d("where operator (KQL)","kusto/query/where-operator?view=microsoft-fabric")]
          ]
        },
        {
          id: "s5", nombre: "Query and analyze data",
          notas: [
            "Visual query editor: crea consultas sin código (arrastrar tablas, merge, group by, filtros) en el warehouse y el SQL analytics endpoint; puedes ver el SQL generado y guardar la consulta como vista. Solo lectura: no ejecuta DML.",
            "SQL: SELECT ... WHERE ... GROUP BY ... HAVING ... ORDER BY; funciones de ventana (ROW_NUMBER, RANK, SUM() OVER); TOP; consultas entre items del mismo workspace con nombres de tres partes (item.esquema.tabla).",
            "KQL: la consulta empieza por la tabla y encadena operadores con |: where (filtrar), project (seleccionar columnas), extend (calcular), summarize ... by (agregar, con bin() para agrupar por tiempo), top/take, sort by, join, render. Se ejecuta en un KQL queryset o en la KQL database.",
            "DAX como lenguaje de consulta: EVALUATE devuelve una tabla; SUMMARIZECOLUMNS agrupa y agrega; FILTER, CALCULATETABLE, TOPN y DEFINE MEASURE/VAR para consultas más complejas. Se ejecuta en la DAX query view de Power BI Desktop o por XMLA (DAX Studio, SSMS)."
          ],
          habilidades: [
            "Select, filter, and aggregate data by using the Visual query editor",
            "Select, filter, and aggregate data by using SQL",
            "Select, filter, and aggregate data by using KQL",
            "Select, filter, and aggregate data by using DAX"
          ],
          docs: [
            [d("Query using the visual query editor","fabric/data-warehouse/visual-query-editor"), d("Query the Warehouse or SQL analytics endpoint","fabric/data-warehouse/query-warehouse"), d("Query data with the Lakehouse query explorer","fabric/data-engineering/lakehouse-query-explorer")],
            [d("Query using the SQL query editor","fabric/data-warehouse/sql-query-editor"), d("Query the Warehouse or SQL analytics endpoint","fabric/data-warehouse/query-warehouse"), d("Author and run T-SQL notebooks","fabric/data-engineering/author-tsql-notebook"), d("GROUP BY (T-SQL)","sql/t-sql/queries/select-group-by-transact-sql"), d("Transact-SQL reference (Fabric)","sql/t-sql/language-reference?view=fabric")],
            [d("Query data in a KQL queryset","fabric/real-time-intelligence/kusto-query-set"), d("Create a KQL queryset","fabric/real-time-intelligence/create-query-set"), d("Kusto Query Language (KQL) overview","kusto/query/?view=microsoft-fabric"), d("Tutorial: learn common KQL operators","kusto/query/tutorials/learn-common-operators?view=microsoft-fabric"), d("KQL quick reference","kusto/query/kql-quick-reference?view=microsoft-fabric"), d("SQL to Kusto query translation","kusto/query/sql-cheat-sheet?view=microsoft-fabric"), d("where operator","kusto/query/where-operator?view=microsoft-fabric"), d("project operator","kusto/query/project-operator?view=microsoft-fabric"), d("summarize operator","kusto/query/summarize-operator?view=microsoft-fabric"), d("bin()","kusto/query/bin-function?view=microsoft-fabric")],
            [d("DAX queries","dax/dax-queries"), d("DAX query view in Power BI Desktop","power-bi/transform-model/dax-query-view"), d("EVALUATE keyword","dax/evaluate-statement-dax"), d("SUMMARIZECOLUMNS function","dax/summarizecolumns-function-dax"), d("FILTER function","dax/filter-function-dax"), d("TOPN function","dax/topn-function-dax")]
          ]
        }
      ]
    },
    {
      id: "d3", nombre: "Implement and manage semantic models", peso: "25–30%", pesoMedio: 27.5,
      secciones: [
        {
          id: "s6", nombre: "Design and build semantic models",
          notas: [
            "Modos de almacenamiento: Import (copia en memoria, VertiPaq, requiere refresco), DirectQuery (consulta al origen en cada visual), Dual (Import o DirectQuery según la consulta, típico en dimensiones de modelos compuestos) y Direct Lake (lee Delta de OneLake con VertiPaq; el 'refresco' solo actualiza metadatos: framing).",
            "Esquema en estrella en el modelo: dimensiones filtran hechos con relaciones uno a varios y dirección de filtro simple; evita relaciones bidireccionales salvo que sean necesarias.",
            "Muchos a muchos: con tabla puente (dos relaciones 1:* hacia la puente) o con relación de cardinalidad varios a varios entre tablas de distinta granularidad. Relaciones inactivas que se activan con USERELATIONSHIP.",
            "DAX: VAR/RETURN (evalúa una vez y mejora la legibilidad); iteradores (SUMX, AVERAGEX, RANKX…); filtrado de tablas (CALCULATE, FILTER, ALL, KEEPFILTERS, REMOVEFILTERS); ventana (WINDOW, OFFSET, INDEX); información (ISBLANK, ISINSCOPE, HASONEVALUE, SELECTEDVALUE, ISFILTERED).",
            "Calculation groups (reutilizan lógica sobre cualquier medida, por ejemplo YTD/PY), dynamic format strings (formato que depende de una expresión DAX) y field parameters (el usuario elige qué medidas o columnas muestra un visual).",
            "Large semantic model storage format: permite superar el límite por defecto de 1 GB hasta el tamaño de la capacidad y mejora el rendimiento de escritura por XMLA; se activa en la configuración del modelo o como formato por defecto del workspace.",
            "Modelos compuestos: combinan tablas de distintos modos de almacenamiento o amplían un semantic model publicado (DirectQuery a semantic models de Power BI) con tablas o medidas locales."
          ],
          habilidades: [
            "Choose a storage mode",
            "Implement a star schema for a semantic model",
            "Implement relationships, such as bridge tables and many-to-many relationships",
            "Write calculations that use DAX variables and functions, such as iterators, table filtering, windowing, and information functions",
            "Implement calculation groups, dynamic format strings, and field parameters",
            "Identify use cases for and configure large semantic model storage format",
            "Design and build composite models"
          ],
          docs: [
            [d("Table storage mode in Power BI semantic models","power-bi/transform-model/desktop-storage-mode"), d("Semantic model modes in the Power BI service","power-bi/connect-data/service-dataset-modes-understand"), d("Direct Lake overview","fabric/fundamentals/direct-lake-overview"), d("DirectQuery model guidance","power-bi/guidance/directquery-model-guidance")],
            [d("Understand star schema and the importance for Power BI","power-bi/guidance/star-schema"), d("Model relationships in Power BI Desktop","power-bi/transform-model/desktop-relationships-understand"), d("Design guidance for date tables","power-bi/guidance/model-date-tables")],
            [d("Many-to-many relationship guidance (bridge tables)","power-bi/guidance/relationships-many-to-many"), d("Many-to-many relationships in Power BI Desktop","power-bi/transform-model/desktop-many-to-many-relationships"), d("Bi-directional relationship guidance","power-bi/guidance/relationships-bidirectional-filtering"), d("Active vs inactive relationship guidance","power-bi/guidance/relationships-active-inactive"), d("USERELATIONSHIP function","dax/userelationship-function-dax")],
            [d("Use variables to improve your DAX formulas","dax/best-practices/dax-variables"), d("VAR keyword","dax/var-dax"), d("SUMX function (iterators)","dax/sumx-function-dax"), d("Filter functions","dax/filter-functions-dax"), d("CALCULATE function","dax/calculate-function-dax"), d("WINDOW function","dax/window-function-dax"), d("OFFSET function","dax/offset-function-dax"), d("INDEX function","dax/index-function-dax"), d("Information functions","dax/information-functions-dax")],
            [d("Create calculation groups in Power BI","power-bi/transform-model/calculation-groups"), d("Create dynamic format strings for measures","power-bi/create-reports/desktop-dynamic-format-strings"), d("Use field parameters in Power BI reports","power-bi/create-reports/power-bi-field-parameters")],
            [d("Large semantic models (configure large storage format)","fabric/enterprise/powerbi/service-premium-large-models")],
            [d("Use composite models in Power BI Desktop","power-bi/transform-model/desktop-composite-models"), d("Composite model guidance","power-bi/guidance/composite-model-guidance"), d("User-defined aggregations","power-bi/transform-model/aggregations-advanced"), d("Live connections vs. DirectQuery","power-bi/connect-data/service-live-connect-dq-datasets")]
          ]
        },
        {
          id: "s7", nombre: "Optimize enterprise-scale semantic models",
          notas: [
            "Rendimiento de consultas y visuales: Performance Analyzer (tiempos de consulta DAX, visual y otros), menos visuales por página, reducción de datos (quitar columnas y filas innecesarias, reducir cardinalidad, desactivar Auto date/time), agregaciones.",
            "Rendimiento DAX: variables en lugar de repetir expresiones, filtros de columna en CALCULATE en vez de FILTER sobre la tabla completa, DIVIDE, COUNTROWS, evitar funciones de error costosas; analizar con DAX query view o DAX Studio.",
            "Direct Lake: framing = refresco de metadatos; 'Keep your Direct Lake data up to date' (automatic updates, activado por defecto) hace framing al detectar cambios en Delta. La propiedad DirectLakeBehavior (Automatic, DirectLakeOnly, DirectQueryOnly) controla la fallback; EVALUATE TABLETRAITS() muestra por qué una tabla hace fallback.",
            "Direct Lake on OneLake: una o varias fuentes Fabric, nunca hace fallback a DirectQuery, admite combinar tablas Import; es la opción recomendada para modelos nuevos. Direct Lake on SQL analytics endpoints: una sola fuente, usa el endpoint para descubrir tablas y vistas y para comprobar permisos, y hace fallback a DirectQuery con vistas SQL o con seguridad SQL (RLS, DDM, OLS).",
            "Incremental refresh: parámetros RangeStart/RangeEnd (DateTime) filtrando la tabla en Power Query; política con periodo de archivo y de refresco, detección de cambios opcional y particiones gestionadas por el servicio; con XMLA puedes refrescar particiones concretas. No aplica a tablas Direct Lake."
          ],
          habilidades: [
            "Implement performance improvements in queries and report visuals",
            "Improve DAX performance",
            "Configure Direct Lake, including default fallback and refresh behavior",
            "Choose between Direct Lake on OneLake and Direct Lake on SQL analytics endpoint",
            "Implement incremental refresh for semantic models"
          ],
          docs: [
            [d("Use Performance Analyzer","power-bi/create-reports/performance-analyzer"), d("Optimization guide for Power BI","power-bi/guidance/power-bi-optimization"), d("Data reduction techniques for Import modeling","power-bi/guidance/import-modeling-data-reduction"), d("User-defined aggregations","power-bi/transform-model/aggregations-advanced"), d("DirectQuery model guidance","power-bi/guidance/directquery-model-guidance")],
            [d("Use variables to improve your DAX formulas","dax/best-practices/dax-variables"), d("Avoid using FILTER as a filter argument","dax/best-practices/dax-avoid-avoid-filter-as-filter-argument"), d("DIVIDE function vs divide operator","dax/best-practices/dax-divide-function-operator"), d("Use COUNTROWS instead of COUNT","dax/best-practices/dax-countrows"), d("Appropriate use of error functions","dax/best-practices/dax-error-functions"), d("DAX query view","power-bi/transform-model/dax-query-view")],
            [d("How Direct Lake works (framing, automatic updates, fallback)","fabric/fundamentals/direct-lake-how-it-works"), d("Direct Lake overview","fabric/fundamentals/direct-lake-overview"), d("Develop Direct Lake semantic models","fabric/fundamentals/direct-lake-develop"), d("Understand Direct Lake query performance","fabric/fundamentals/direct-lake-understand-storage"), d("Analyze Direct Lake query processing","fabric/fundamentals/direct-lake-analyze-query-processing"), d("Integrate Direct Lake security","fabric/fundamentals/direct-lake-security-integration")],
            [d("Direct Lake overview (Direct Lake on OneLake vs. on SQL)","fabric/fundamentals/direct-lake-overview#key-concepts-and-terminology"), d("Compare storage mode capabilities","fabric/fundamentals/direct-lake-overview#compare-storage-mode-capabilities"), d("Use Direct Lake in Power BI Desktop","fabric/fundamentals/direct-lake-power-bi-desktop"), d("Use Direct Lake in Power BI web modeling","fabric/fundamentals/direct-lake-web-modeling")],
            [d("Incremental refresh and real-time data overview","power-bi/connect-data/incremental-refresh-overview"), d("Configure incremental refresh","power-bi/connect-data/incremental-refresh-configure"), d("Advanced incremental refresh with the XMLA endpoint","power-bi/connect-data/incremental-refresh-xmla"), d("Troubleshoot incremental refresh","power-bi/connect-data/incremental-refresh-troubleshoot")]
          ]
        }
      ]
    }
  ]
};
})();
