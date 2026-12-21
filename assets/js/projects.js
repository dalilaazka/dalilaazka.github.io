window.PORTFOLIO_PROJECTS = [
  {
    "id": "lidar-north-jakarta",
    "category": "Professional Project",
    "title": "LiDAR-Based Terrain & LoD2 3D Building Modelling in North Jakarta",
    "short": "LiDAR point-cloud processing for coastal terrain representation and LoD2 3D building models.",
    "location": "North Jakarta, Indonesia",
    "year": "2024–2025",
    "images": [
  "assets/images/projects/lidar-01.jpeg",
  "assets/images/projects/lidar-02.jpg"
],
    "overview": "Processed LiDAR point-cloud data to generate a coastal Digital Terrain Model (DTM) and LoD2 3D building models for selected priority areas. The work supports detailed representation of terrain and built-up structures in a low-lying coastal environment.",
    "scope": [
      "DTM coverage: North Jakarta coastal corridor.",
      "LoD2 building modelling areas: Marunda, JIS and surrounding area, Muara Angke, and Muara Baru."
    ],
    "data": [
      "LiDAR point-cloud data supplied for the project."
    ],
    "method": [
      "Convert LAZ data to LAS.",
      "Classify point clouds, including ground and building classes.",
      "Clean classification errors.",
      "Use ground-classified points to generate the raster DTM.",
      "Create building footprints from building-classified points.",
      "Generate LoD2 building models using automated roof-type options in ArcGIS, followed by manual quality checks and corrections."
    ],
    "tools": [
      "ArcGIS Pro",
      "LiDAR point-cloud processing"
    ],
    "outputs": [
      "Raster DTM for the North Jakarta coastal corridor.",
      "LoD2 3D building models for four priority areas."
    ],
    "note": "Roof type selection was automated in ArcGIS and followed by manual quality control. The workflow should not be described as manual roof geometry construction from scratch."
  },
  {
    "id": "rspi-indonesia",
    "category": "Professional Project",
    "title": "Relative Spatial Poverty Index Mapping",
    "short": "A nationwide relative poverty assessment using multiple geospatial proxy indicators.",
    "location": "Indonesia",
    "year": "2024",
    "images": [
  "assets/images/projects/rspi-01.png",
  "assets/images/projects/rspi-02.jpeg"
],
    "overview": "Developed a nationwide geospatial-based relative poverty assessment by integrating building density, nighttime light intensity, built-up index, and distance to residential buildings. Multi-source spatial indicators were processed, normalized, and combined using a weighted linear combination approach to identify spatial variations in relative poverty across Indonesia.",
    "scope": [
      "Nationwide coverage across Indonesia."
    ],
    "data": [
      "OpenStreetMap building data.",
      "VIIRS nighttime light data.",
      "Sentinel-2 imagery."
    ],
    "method": [
      "Calculate building density using building centroids and Kernel Density.",
      "Create a mean VIIRS nighttime-light composite for January–May 2024 in Google Earth Engine.",
      "Process Sentinel-2 imagery to derive NDVI and NDBI-based built-up indicators.",
      "Calculate Euclidean distance from residential building centroids.",
      "Normalize indicators to a 0–1 range and combine them using a weighted linear combination in ArcGIS Pro."
    ],
    "tools": [
      "Google Earth Engine (JavaScript)",
      "QGIS",
      "ArcGIS Pro",
      "Sentinel-2",
      "VIIRS",
      "OpenStreetMap"
    ],
    "outputs": [
      "Nationwide Relative Spatial Poverty Index map and supporting indicator layers."
    ],
    "note": "This is a relative spatial poverty assessment using geospatial proxies, not a direct measurement of household income or absolute poverty. Confirm the final built-up-index calculation and exact weights against project documentation before publication."
  },
  {
    "id": "natural-hazards",
    "category": "Professional Project",
    "title": "Natural Disaster Hazard Mapping",
    "short": "Preparation and thematic visualization of natural hazard datasets across Indonesia.",
    "location": "Indonesia",
    "year": "2024–2025",
   "images": [
  "assets/images/projects/hazard-01.png",
  "assets/images/projects/hazard-02.png"
],
    "overview": "Prepared and visualized thematic datasets representing natural hazard conditions across Indonesia. The work brings multiple hazard layers into a consistent mapping presentation for geographic comparison and communication.",
    "scope": [
      "National-scale thematic mapping."
    ],
    "data": [
      "Existing hazard datasets from Indonesian geospatial and disaster-related sources, including institutional portals where applicable."
    ],
    "method": [
      "Review and prepare existing raster datasets.",
      "Clip raster extents to remove unnecessary zero or NoData areas outside relevant island boundaries.",
      "Apply thematic symbology and prepare map layouts for clear communication."
    ],
    "tools": [
      "ArcGIS Pro",
      "Raster data preparation",
      "Cartographic visualization"
    ],
    "outputs": [
      "Thematic hazard maps. Candidate themes include earthquake, volcanic eruption, landslide, tsunami, liquefaction, ground amplification, fluvial flood, drought, and forest fire."
    ],
    "note": "Not every hazard dataset was independently modelled. Some source rasters were already prepared; the described work is strongest around spatial preparation, clipping, symbology, and layout. Confirm the final included themes before publication."
  },
  {
    "id": "historical-flood",
    "category": "Professional Project",
    "title": "Historical Flood Occurrence Mapping: Fluvial and Coastal Flood Potential",
    "short": "A village-level historical flood inventory organized into fluvial and coastal flood potential layers.",
    "location": "Indonesia",
    "year": "2024–2025",
    "images": [
  "assets/images/projects/flood-01.jpg",
  "assets/images/projects/flood-02.jpg"
],
    "overview": "Compiled historical village-level flood occurrence records to identify areas repeatedly or newly affected by fluvial and coastal flooding. The resulting layers provide a spatial inventory for subsequent overlay and risk analysis.",
    "scope": [
      "Nationwide coverage across Indonesia.",
      "Two separate outputs: potential fluvial flood and potential coastal/tidal flood."
    ],
    "data": [
      "Village-level flood-affected records from BNPB, beginning with the 2020 dataset and tracing earlier and later records where available."
    ],
    "method": [
      "Use 2020 as the initial reference year based on the available record set.",
      "Trace earlier and later records to identify additional villages recorded as affected.",
      "Map affected villages and consolidate them into potential flood layers.",
      "Separate fluvial and coastal/tidal events based on the event classification in the source records."
    ],
    "tools": [
      "GIS data preparation",
      "ArcGIS Pro",
      "BNPB flood occurrence records"
    ],
    "outputs": [
      "Two spatial layers: potential fluvial flood and potential coastal/tidal flood.",
      "Layers used in later overlay analysis with land subsidence and other spatial variables."
    ],
    "note": "This is a historical inventory and spatial data preparation project, not hydrological or hydraulic flood modelling. Event type follows BNPB source records."
  },
  {
    "id": "illegal-mining",
    "category": "Professional Project",
    "title": "Illegal Mining Identification Mapping",
    "short": "Remote sensing-assisted identification of potential mining areas using spectral indices and visual review.",
    "location": "Indonesia",
    "year": "2024",
    "images": [
  "assets/images/projects/mining-01.jpg",
  "assets/images/projects/mining-02.jpg"
],
    "overview": "Used remote sensing indicators and visual interpretation to identify areas with potential mining activity. The workflow combines spectral indices with manual digitization and review using high-resolution imagery.",
    "scope": [
      "National and regional mapping outputs, depending on the map layout."
    ],
    "data": [
      "Satellite imagery used to derive NDVI and NDWI.",
      "High-resolution imagery for visual review."
    ],
    "method": [
      "Derive NDVI and NDWI to support interpretation of land-surface characteristics.",
      "Manually digitize suspected mining areas.",
      "Clean the digitized polygons and review them against high-resolution imagery."
    ],
    "tools": [
      "Remote sensing",
      "NDVI",
      "NDWI",
      "GIS digitization and editing"
    ],
    "outputs": [
      "Maps of potential mining areas and supporting index visualizations."
    ],
    "note": "Use “potential illegal mining areas” or “suspected mining areas”. This workflow was not fully automated and does not constitute formal legal verification."
  },
  {
    "id": "illegal-palm",
    "category": "Professional Project",
    "title": "Illegal Palm Plantation Identification Mapping",
    "short": "Visual interpretation and spatial classification of oil palm plantation areas in West Kalimantan.",
    "location": "West Kalimantan, Indonesia",
    "year": "2024",
    "images": [
  "assets/images/projects/palm-01.jpg",
  "assets/images/projects/palm-02.jpg"
],
    "overview": "Interpreted Sentinel-2 imagery to identify and classify oil palm plantation patterns in relation to concession boundaries and forest-function areas. The analysis combines visual interpretation, spectral indices, and spatial overlay.",
    "scope": [
      "West Kalimantan (Kalimantan Barat)."
    ],
    "data": [
      "Sentinel-2 imagery.",
      "Oil palm concession boundary shapefile; source to be confirmed.",
      "Forest-function shapefile from KLHK, identified as KWSHUTAN_AR_250K."
    ],
    "method": [
      "Review Sentinel-2 imagery and use NDVI/NDWI as supporting indicators.",
      "Interpret oil palm plantation patterns visually and digitize relevant areas.",
      "Overlay the interpreted areas with oil palm concession boundaries and KLHK forest-function classes.",
      "Classify the mapped areas into three project categories."
    ],
    "tools": [
      "Sentinel-2",
      "NDVI",
      "NDWI",
      "GIS digitization",
      "KLHK forest-function spatial data"
    ],
    "outputs": [
      "Three mapped classes: potentially illegal plantation areas; legal plantation areas; and legal plantations extending into forest areas."
    ],
    "note": "These are project classification categories, not a legal determination. Actual legality depends on permit, concession, and applicable legal status. Confirm the concession dataset source before publishing."
  },
  {
    "id": "capstone-north-jakarta",
    "category": "Academic Project",
    "title": "Capstone Project: North Jakarta Coastal Flood Assessment",
    "short": "Integrated 3D surface and subsurface modelling, tidal flood assessment, and an interactive dashboard.",
    "location": "Marunda, JIS and surrounding area, Muara Angke, and Muara Baru · North Jakarta",
    "year": "2024",
    "images": [
  "assets/images/projects/capstone-1.jpeg",
  "assets/images/projects/capstone-2.jpeg"
],
    "overview": "A five-member capstone project integrating surface and subsurface information with coastal flood modelling to examine exposure in four North Jakarta coastal areas. The project also developed an interactive dashboard to communicate spatial information and scenario results.",
    "scope": [
      "Four North Jakarta coastal areas: Marunda, JIS and surrounding area, Muara Angke, and Muara Baru.",
      "Team project involving five members."
    ],
    "data": [
      "LiDAR-derived surface information.",
      "Borehole data for subsurface representation.",
      "Tidal flood modelling outputs.",
      "Exposure information for residential areas and paddy fields."
    ],
    "method": [
      "Build 3D surface models from LiDAR data.",
      "Develop subsurface representations using borehole information.",
      "Integrate the surface/subsurface models with 2D tidal flood modelling.",
      "Identify exposed areas and estimate potential economic losses for residential areas and paddy fields under scenarios with and without protective dikes.",
      "Integrate project outputs into an interactive dashboard."
    ],
    "tools": [
      "LiDAR",
      "GIS",
      "Mapbox GL JS",
      "ArcGIS Online"
    ],
    "outputs": [
      "3D surface and subsurface visualizations.",
      "Flood exposure and scenario comparison.",
      "Interactive dashboard for spatial exploration."
    ],
    "note": "Numerical loss estimates and flood-depth differences should be added only after checking the final report and scenario assumptions."
  },
  {
    "id": "mbkm-cimahi",
    "category": "Academic Project",
    "title": "MBKM: High-Resolution Geospatial Mapping for Cimahi City",
    "short": "UAV, GNSS, photogrammetry, and thematic mapping for urban planning applications.",
    "location": "Cimahi, West Java, Indonesia",
    "year": "2023–2024",
   "images": [
  "assets/images/projects/mbkm-1.jpeg",
  "assets/images/projects/mbkm-2.jpeg"
],
    "overview": "A five-month collaborative programme with BPN Cimahi and PUPR Cimahi, involving a 12-member team. The work supported the preparation of high-resolution geospatial information and thematic layers for urban planning applications.",
    "scope": [
      "Five-month programme.",
      "Collaboration with BPN Cimahi and PUPR Cimahi.",
      "Team of 12 members."
    ],
    "data": [
      "UAV imagery.",
      "Ground Control Point (GCP) measurements using GNSS.",
      "Thematic spatial data for urban facilities and land-use-related features."
    ],
    "method": [
      "Conduct UAV data acquisition and GNSS-based GCP surveying.",
      "Process aerial imagery through photogrammetric workflows.",
      "Generate dense cloud and elevation products, including DEM, DSM, and DTM.",
      "Validate mapping accuracy.",
      "Digitize and validate thematic layers, including pedestrian facilities, non-green open space, bus stops, worship facilities, and green open space.",
      "Integrate thematic outputs into CimahiNgahiji WebGIS to support RDTR-related work."
    ],
    "tools": [
      "UAV surveying",
      "GNSS",
      "Photogrammetry",
      "GIS",
      "CimahiNgahiji WebGIS"
    ],
    "outputs": [
      "High-resolution geospatial products and thematic maps.",
      "Validated thematic layers integrated into the CimahiNgahiji WebGIS."
    ],
    "note": "Present this as a collaborative academic programme, not as an individual delivery of the entire city mapping workflow."
  }
];
