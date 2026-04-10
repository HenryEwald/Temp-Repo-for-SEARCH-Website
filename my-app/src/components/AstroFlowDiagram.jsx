import React, { useCallback, useEffect, useRef, useState } from 'react';
import MxFactory from 'mxgraph';

// Initialise the mxGraph factory once at module level.
const mx = MxFactory({
  mxBasePath:        '/',
  mxImageBasePath:   '/',
  mxLoadResources:   false,
  mxLoadStylesheets: false,
});

// mxCodec.decode() resolves cell constructors via window[nodeName].
// Factory keeps classes in its closure — expose them so decode works.
Object.assign(window, mx);

// ── Register draw.io extended shapes not built into vanilla mxGraph ───────────
(function registerDrawioShapes() {
  const { mxShape, mxUtils: U, mxCellRenderer: CR, mxActor } = mx;

  // step — chevron: notch on left, point on right
  function StepShape() { mxShape.call(this); }
  U.extend(StepShape, mxShape);
  StepShape.prototype.paintBackground = function (c, x, y, w, h) {
    var dx = w * 0.15;
    c.begin();
    c.moveTo(x,          y);
    c.lineTo(x + w - dx, y);
    c.lineTo(x + w,      y + h / 2);
    c.lineTo(x + w - dx, y + h);
    c.lineTo(x,          y + h);
    c.lineTo(x + dx,     y + h / 2);
    c.close();
    c.fillAndStroke();
  };
  CR.registerShape('step', StepShape);

  // process — rectangle with vertical bars at ±10% (ISO 5807)
  function ProcessShape() { mxShape.call(this); }
  U.extend(ProcessShape, mxShape);
  ProcessShape.prototype.paintBackground = function (c, x, y, w, h) {
    c.rect(x, y, w, h);
    c.fillAndStroke();
  };
  ProcessShape.prototype.paintForeground = function (c, x, y, w, h) {
    var dx = Math.max(4, Math.min(10, w * 0.1));
    c.begin();
    c.moveTo(x + dx,     y); c.lineTo(x + dx,     y + h);
    c.moveTo(x + w - dx, y); c.lineTo(x + w - dx, y + h);
    c.stroke();
  };
  CR.registerShape('process', ProcessShape);

  // parallelogram — lean-right slanted rectangle
  function ParallelogramShape() { mxShape.call(this); }
  U.extend(ParallelogramShape, mxShape);
  ParallelogramShape.prototype.paintBackground = function (c, x, y, w, h) {
    var dx = Math.min(w * 0.2, h);
    c.begin();
    c.moveTo(x + dx,     y);
    c.lineTo(x + w,      y);
    c.lineTo(x + w - dx, y + h);
    c.lineTo(x,          y + h);
    c.close();
    c.fillAndStroke();
  };
  CR.registerShape('parallelogram', ParallelogramShape);

  // umlActor — reuse mxActor (built-in stick-figure, different name in draw.io)
  CR.registerShape('umlActor', mxActor);
}());

const XML_URL =
  '/astrousa/interactive%20diagrams/ASTRO-USA%20Flow%20Chart%20Version%201.8.xml';

// ── Key / legend definitions ──────────────────────────────────────────────────
const KEY_ITEMS = [
  { id: 'hvac',    label: 'HVAC',             color: '#FFD966', textColor: '#143642', icon: 'fa-wind' },
  { id: 'control', label: 'Control Systems',  color: '#FF99FF', textColor: '#143642', icon: 'fa-sliders-h' },
  { id: 'waste',   label: 'Waste Management', color: '#FF9933', textColor: '#143642', icon: 'fa-recycle' },
  { id: 'hydro',   label: 'Hydroponics',      color: '#44BB66', textColor: '#ffffff', icon: 'fa-seedling' },
  { id: 'crew',    label: 'Crew Areas',       color: '#AAAAAA', textColor: '#143642', icon: 'fa-users' },
  { id: 'lab',     label: 'Lab & Research',   color: '#00CCCC', textColor: '#143642', icon: 'fa-flask' },
  { id: 'airlock', label: 'Airlock',          color: '#B5739D', textColor: '#ffffff', icon: 'fa-door-open' },
  { id: 'fire',    label: 'Fire Control',     color: '#FF5555', textColor: '#ffffff', icon: 'fa-fire-extinguisher' },
  { id: 'power',   label: 'Power',            color: '#D4AA00', textColor: '#143642', icon: 'fa-bolt' },
  { id: 'water',   label: 'Water',            color: '#5599CC', textColor: '#ffffff', icon: 'fa-tint' },
  { id: 'myco',    label: 'Mycoponics',       color: '#B266FF', textColor: '#ffffff', icon: 'fa-leaf' },
];

// Structural swimlane labels whose entire subtree belongs to a system.
// addCellAndDescendants() is applied to each matched swimlane.
const SYSTEM_LABELS = {
  hvac:    ['HVAC', 'HVAC Sensors and Detectors'],
  control: ['Control Systems'],
  waste:   ['Waste Management Bioreactor Systems', 'FMBR Production System', 'Bathroom'],
  hydro:   ['Autonomous Hydroponic Systems'],
  crew:    ['Laundry Room', 'Kitchen', 'Medbay'],
  lab:     ['Lab and Work Area'],
  airlock: ['Airlock'],
  fire:    ['Fire Control Systems'],
  power:   ['Power Generation, Supply, and Storage System'],
  myco:    ['Mycoponic Systems'],
};

// Fill colors (lowercase hex) for standalone sibling nodes that belong to a
// system but are not structurally inside its swimlane. These extend structural
// matching to catch nodes placed at the outer-container level.
// Source: fillColor audit of the XML (see ASTRO-USA Flow Chart v1.8).
const SYSTEM_EXTRA_COLORS = {
  hvac:    new Set(['#ffe599', '#fff2cc']),  // HVAC sensors sub-lane + temp/humidity/pressure controls
  control: new Set(['#ffcce6']),             // SIMOC Live, Alarms, OPTO 22
  waste:   new Set(['#ffcc99']),             // Urine, Fecal Matter, Permeate, food/bioreactor waste nodes
  hydro:   new Set(['#99ff99']),             // CO2, O2 clouds, Hydroponic Towers, Food flow nodes
  crew:    new Set(['#e6e6e6']),             // Washing Machine, standalone sinks, Dishwasher, Medical O2
  lab:     new Set(['#ccffff']),             // Lab equipment placed outside the swimlane
  airlock: new Set(['#e6d0de']),             // Vacuum Pump, Air Pump, Pressure Sensors when standalone
  fire:    new Set(['#ffcccc']),             // Sprinkler System, standalone fire-sensor nodes
  power:   new Set(['#ffffcc']),             // Solar panels, batteries, biogas, Sun, Electricity nodes
  water:   new Set(['#99ccff']),             // Water Waste Tank, Potable Water Tank, Water Sensors, H2O Vapor
  myco:    new Set(['#b266ff', '#e5ccff']),  // Mycoponics nodes
};

// ── Node descriptions (ICES-2026-251) ────────────────────────────────────────
const NODE_DESCRIPTIONS = {
  'ASTRO-USA Habitat':
    'The outermost boundary of the closed-loop analog habitat. Contains all crew living quarters, lab, kitchen, medical bay, laundry, and life-support subsystems within a shipping-container-derived shell.',
  'HVAC':
    'Heating, Ventilation, and Air Conditioning. Maintains atmospheric temperature (18–24 °C), humidity, and gas composition throughout the habitat, with dedicated sensor networks feeding SIMOC Live.',
  'HVAC Sensors and Detectors':
    'CO₂, O₂, temperature, and humidity sensors distributed throughout the habitat. Continuously stream data to SIMOC Live for real-time atmospheric monitoring and alarm triggering.',
  'HVAC Systems':
    'Air handler units, HEPA filtration banks, and circulation fans. Automated via Opto 22 controllers based on sensor readings from the HVAC sensor network.',
  'Control Systems':
    'Central automation and monitoring hub. SIMOC Live provides real-time dashboard access to all habitat sensors; Opto 22 PLCs execute automated control loops and trigger alarms on threshold violations.',
  'SIMOC Live':
    'Browser-based real-time habitat monitoring platform. Streams all sensor data to a live dashboard accessible inside or outside the habitat.',
  'Alarms':
    'Automated multi-threshold alarm system. Triggered by CO₂ overruns, O₂ depletion, fire sensors, pressure anomalies, or bioreactor faults.',
  'Laundry Room':
    'Crew laundry facility. Greywater effluent from the washing machine is collected and routed to the waste water holding tank for treatment and potential recovery.',
  'Washing Machine':
    'Generates greywater (detergent + lint load). Effluent is plumbed to the waste management system for water recovery.',
  'Medbay':
    'Dedicated medical bay with a sink, first-aid stores, and an independent O₂ supply line from the hydroponic system. Supports crew health monitoring for multi-day mission simulations.',
  'Sink':
    'Greywater source. Water from sinks throughout the habitat is collected and routed to the waste management holding tank.',
  'Kitchen':
    'Food preparation area with refrigerator/freezer, sink, and cooking facilities. Greywater is channelled to waste management; crew meals are partially sourced from the hydroponic bays.',
  'Lab and Work Area':
    'Multi-function research lab: algae cultivation trays, sample refrigerator/freezer, autoclave for sterilisation, and computer workstations for mission data entry and analysis.',
  'Waste Management Bioreactor Systems':
    'Two-stage biological treatment train (APMBR → SAMBR) that processes all crew solid and liquid waste into treated permeate water and nutrient-rich fertiliser for the hydroponic system — closing the water and nutrient loops.',
  'APMBR':
    'Anaerobic-Phototrophic Membrane Bio Reactor. First treatment stage: anaerobic digestion with phototrophic bacteria breaks down solid fecal waste, generating biogas and a liquid digestate that feeds into the SAMBR.',
  'SAMBR':
    'Suspended Aerobic Membrane Bio Reactor. Second treatment stage: aerobic membrane filtration polishes the APMBR digestate to near-potable quality permeate and concentrates nutrients into a usable fertiliser fraction.',
  'Autonomous Hydroponic Systems':
    'NFT (Nutrient Film Technique) tower arrays with automated pH and EC sensors, nutrient dosing pumps, and grow-light scheduling. Receives fertiliser permeate directly from the bioreactor train.',
  'Airlock':
    'EVA transition zone. A vacuum pump, air pump, and redundant pressure sensors allow safe cycling of crew between habitat atmosphere and the external environment, mirroring spacecraft airlock protocols.',
  'Fire Control Systems':
    'Automated sprinkler grid and ionisation smoke detectors integrated with the Control Systems alarm network.',
  'CO2':
    'Carbon dioxide produced by crew respiration and microbial activity. Scrubbed by the HVAC system and potentially supplied as a carbon supplement to algae cultivation trays.',
  'O2':
    'Oxygen generated by plant photosynthesis in the hydroponic bays and algae trays. Supplemental O₂ is routed to the medbay O₂ line.',
  'Urine':
    'Crew urine collected and directed to the SAMBR secondary treatment stage for water recovery and nutrient extraction.',
  'Fecal Matter':
    'Crew solid waste directed to the APMBR primary digestion stage, where anaerobic bacteria break it down into biogas and liquid digestate.',
  'Permeate and "Fertilizer\'s"':
    'Bioreactor train output: high-quality permeate water (suitable for irrigation) and a concentrated nutrient solution used as fertiliser in the NFT hydroponic towers.',
  'Hydroponics':
    'Outer hydroponics zone encompassing all plant cultivation systems — NFT towers, propagation trays, and the algae section in the lab.',
  'Water Waste Tank':
    'Holding tank that aggregates greywater from the kitchen sink, laundry, and medbay before routing to the bioreactor pre-treatment stage.',
  'Algae':
    'Microalgae culture trays in the Lab and Work Area. Produce supplemental O₂, biomass for potential crew nutrition, and act as a tertiary biological filter for the water loop.',
  'Autoclave':
    'High-pressure steam steriliser used in the lab to decontaminate biological waste, instruments, and growth media before reuse or disposal.',
  'Vacuum Pump':
    'Component of the airlock depressurisation sequence — evacuates the airlock chamber before EVA egress.',
  'Air Pump':
    'Re-pressurises the airlock to habitat atmospheric pressure after EVA return.',
  'Sprinkler System':
    'Wet-pipe fire suppression distributed across all habitat compartments. Triggered automatically by the Fire Control Systems alarm node.',
};

// ── Strip HTML tags from mxGraph cell values ─────────────────────────────────
function cleanLabel(value) {
  if (!value || typeof value !== 'string') return '';
  return value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/?(div|p|span|b|i|em|strong)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

// ── Collect a cell and all its model descendants into a Set ───────────────────
function addCellAndDescendants(model, cell, result) {
  if (!cell) return;
  result.add(cell);
  const n = model.getChildCount(cell);
  for (let i = 0; i < n; i++) {
    addCellAndDescendants(model, model.getChildAt(cell, i), result);
  }
}

// Extract fillColor from an mxGraph style string, normalized to lowercase hex.
function extractFillColor(style) {
  if (!style) return null;
  const m = style.match(/fillColor=([^;]+)/i);
  return m ? m[1].toLowerCase().trim() : null;
}

// ── Apply/remove dimming for the current set of toggled-off system IDs ────────
// Two-phase matching per system:
//   1. Structural — swimlane labels in SYSTEM_LABELS + all their model descendants
//   2. Color — standalone sibling nodes whose fillColor appears in SYSTEM_EXTRA_COLORS
// Strategy: restore ALL cells to originals first, then re-apply every active
// toggle. This handles overlapping systems and multiple simultaneous toggles.
function applyToggles(graph, labelMap, origStyles, offIds) {
  const model  = graph.getModel();
  const cells  = Object.values(model.cells || {});

  // Snapshot original styles before the very first mutation.
  cells.forEach(cell => {
    if (!origStyles.has(cell.id)) {
      origStyles.set(cell.id, model.getStyle(cell) || '');
    }
  });

  // Collect cells to dim.
  const toDim = new Set();
  offIds.forEach(sysId => {
    // Phase 1 — structural: find the named swimlanes and all their descendants.
    (SYSTEM_LABELS[sysId] || []).forEach(label => {
      (labelMap.get(label) || []).forEach(cell => {
        addCellAndDescendants(model, cell, toDim);
      });
    });

    // Phase 2 — color: catch standalone sibling nodes with matching fill colors.
    const colorSet = SYSTEM_EXTRA_COLORS[sysId];
    if (colorSet) {
      cells.forEach(cell => {
        const fc = extractFillColor(origStyles.get(cell.id) || '');
        if (fc && colorSet.has(fc)) toDim.add(cell);
      });
    }
  });

  // Collect edges that connect to at least one dimmed vertex → dash + fade.
  const toDash = new Set();
  cells.forEach(cell => {
    if (!model.isEdge(cell)) return;
    const src = model.getTerminal(cell, true);
    const tgt = model.getTerminal(cell, false);
    if (toDim.has(src) || toDim.has(tgt)) toDash.add(cell);
  });

  model.beginUpdate();
  try {
    cells.forEach(cell => {
      const orig = origStyles.get(cell.id);
      if (toDim.has(cell)) {
        model.setStyle(cell, orig + ';opacity=25');
      } else if (toDash.has(cell)) {
        model.setStyle(cell, orig + ';opacity=25;dashed=1');
      } else {
        model.setStyle(cell, orig);
      }
    });
  } finally {
    model.endUpdate();
  }
}

// ── Component ─────────────────────────────────────────────────────────────────
const AstroFlowDiagram = () => {
  const containerRef    = useRef(null);
  const graphRef        = useRef(null);
  const labelMapRef     = useRef(null);   // Map<label, cell[]> built after decode
  const origStylesRef   = useRef(new Map()); // Map<cellId, originalStyle>

  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [activeNode, setActiveNode]   = useState(null);
  const [offSystems, setOffSystems]   = useState([]); // system IDs currently toggled off

  // ── Main effect: create graph, load XML, wire events ─────────────────────
  useEffect(() => {
    let destroyed      = false;
    let resizeObserver = null;

    const { mxGraph: MxGraph, mxUtils, mxCodec: MxCodec, mxEvent } = mx;

    (async () => {
      try {
        // Create graph
        const graph = new MxGraph(containerRef.current);
        graphRef.current = graph;

        graph.setEnabled(false);
        graph.setConnectable(false);
        graph.setCellsMovable(false);
        graph.setCellsResizable(false);
        graph.setPanning(true);
        graph.setTooltips(true);
        graph.panningHandler.useLeftButtonForPanning = true;
        graph.setHtmlLabels(true);
        graph.border = 30;

        // draw.io named style shortcuts (ellipse;… rhombus;… swimlane;… text;…)
        const ss = graph.getStylesheet();
        ss.putCellStyle('ellipse',  { shape: 'ellipse',  perimeter: 'ellipsePerimeter' });
        ss.putCellStyle('rhombus',  { shape: 'rhombus',  perimeter: 'rhombusPerimeter', verticalAlign: 'middle' });
        ss.putCellStyle('swimlane', { shape: 'swimlane', startSize: 23 });
        ss.putCellStyle('text',     { fillColor: 'none', strokeColor: 'none', align: 'left', verticalAlign: 'middle' });

        // Tooltips
        graph.getTooltipForCell = (cell) => {
          if (!cell || !cell.value) return '';
          return NODE_DESCRIPTIONS[cleanLabel(cell.value)] || cleanLabel(cell.value);
        };
        if (graph.tooltipHandler) graph.tooltipHandler.delay = 600;

        // Fetch + decode XML
        const res = await fetch(XML_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status} — could not load diagram file`);
        const xmlText = await res.text();
        if (destroyed) return;

        const doc     = mxUtils.parseXml(xmlText);
        const modelEl = doc.getElementsByTagName('mxGraphModel')[0];
        if (!modelEl) throw new Error('mxGraphModel not found in diagram XML');

        const codec = new MxCodec(doc);
        graph.getModel().beginUpdate();
        try {
          codec.decode(modelEl, graph.getModel());
        } finally {
          graph.getModel().endUpdate();
        }
        graph.refresh();
        await new Promise(r => setTimeout(r, 0));
        if (destroyed) return;
        graph.fit();

        // Build label → cell[] map for toggle system
        const labelMap = new Map();
        Object.values(graph.getModel().cells || {}).forEach(cell => {
          if (!cell.value) return;
          const lbl = cleanLabel(cell.value);
          if (!lbl) return;
          if (!labelMap.has(lbl)) labelMap.set(lbl, []);
          labelMap.get(lbl).push(cell);
        });
        labelMapRef.current = labelMap;

        // Click → detail panel
        graph.addListener(mxEvent.CLICK, (_s, evt) => {
          const cell = evt.getProperty('cell');
          if (!cell || !cell.value) { setActiveNode(null); return; }
          const label = cleanLabel(cell.value);
          if (label) setActiveNode(label);
          evt.consume();
        });

        // Ctrl/Cmd + scroll to zoom
        const onWheel = (e) => {
          if (!e.ctrlKey && !e.metaKey) return;
          e.preventDefault();
          if (e.deltaY < 0) graph.zoomIn(); else graph.zoomOut();
        };
        containerRef.current.addEventListener('wheel', onWheel, { passive: false });

        // Pointer cursor when hovering a clickable vertex
        const onMouseMove = (e) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const cell = graph.getCellAt(e.clientX - rect.left, e.clientY - rect.top);
          const clickable = cell && cell.vertex && cell.value && cleanLabel(cell.value);
          containerRef.current.style.cursor = clickable ? 'pointer' : 'grab';
        };
        const onMouseLeave = () => {
          if (containerRef.current) containerRef.current.style.cursor = 'grab';
        };
        containerRef.current.addEventListener('mousemove', onMouseMove);
        containerRef.current.addEventListener('mouseleave', onMouseLeave);

        // Resize observer
        resizeObserver = new ResizeObserver(() => {
          if (!destroyed && graphRef.current) graphRef.current.sizeDidChange();
        });
        resizeObserver.observe(containerRef.current);

        if (!destroyed) setLoading(false);

      } catch (err) {
        if (!destroyed) { setError(err.message); setLoading(false); }
      }
    })();

    return () => {
      destroyed = true;
      if (resizeObserver) resizeObserver.disconnect();
      if (graphRef.current) { graphRef.current.destroy(); graphRef.current = null; }
    };
  }, []);

  // ── Effect: re-apply dimming whenever offSystems changes ─────────────────
  useEffect(() => {
    if (!graphRef.current || !labelMapRef.current) return;
    applyToggles(graphRef.current, labelMapRef.current, origStylesRef.current, offSystems);
  }, [offSystems]);

  // ── Key toggle handler ────────────────────────────────────────────────────
  const toggleSystem = useCallback((id) => {
    setOffSystems(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  }, []);

  // ── Toolbar ───────────────────────────────────────────────────────────────
  const handleFit     = () => graphRef.current?.fit();
  const handleZoomIn  = () => graphRef.current?.zoomIn();
  const handleZoomOut = () => graphRef.current?.zoomOut();
  const handleActual  = () => graphRef.current?.zoomActual();
  const closePanel    = () => setActiveNode(null);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="astro-diagram-wrap" data-aos="fade-up">

      <div className="astro-diagram-toolbar">
        <span className="diagram-toolbar-label">
          <i className="fas fa-project-diagram" aria-hidden="true" />
          {' '}Interactive System Flow Diagram
        </span>
        <div className="diagram-toolbar-btns">
          <button className="diagram-toolbar-btn" onClick={handleFit}     title="Fit to view"  aria-label="Fit to view">
            <i className="fas fa-compress-arrows-alt" aria-hidden="true" />
          </button>
          <button className="diagram-toolbar-btn" onClick={handleZoomIn}  title="Zoom in"      aria-label="Zoom in">
            <i className="fas fa-plus" aria-hidden="true" />
          </button>
          <button className="diagram-toolbar-btn" onClick={handleZoomOut} title="Zoom out"     aria-label="Zoom out">
            <i className="fas fa-minus" aria-hidden="true" />
          </button>
          <button className="diagram-toolbar-btn" onClick={handleActual}  title="Actual size"  aria-label="Actual size">
            <i className="fas fa-expand" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ── System key / legend ─────────────────────────────────────────── */}
      <div className="astro-diagram-key" role="group" aria-label="System visibility toggles">
        <span className="astro-diagram-key-heading">Toggle systems:</span>
        {KEY_ITEMS.map(item => {
          const isOff = offSystems.includes(item.id);
          return (
            <button
              key={item.id}
              className={`astro-key-btn${isOff ? ' off' : ''}`}
              onClick={() => toggleSystem(item.id)}
              aria-pressed={isOff}
              title={isOff ? `Show ${item.label}` : `Hide ${item.label}`}
              style={{ '--key-bg': item.color, '--key-fg': item.textColor }}
            >
              <i className={`fas ${item.icon}`} aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="astro-diagram-stage">
        <div
          className="astro-diagram-container"
          ref={containerRef}
          role="img"
          aria-label="ASTRO-USA functional flow diagram — interactive"
        />
        {loading && !error && (
          <div className="astro-diagram-loading" aria-live="polite">
            <div className="diagram-spinner" aria-hidden="true" />
            <span>Loading diagram…</span>
          </div>
        )}
        {error && (
          <div className="astro-diagram-loading astro-diagram-error" aria-live="assertive">
            <i className="fas fa-exclamation-triangle" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </div>

      <p className="astro-diagram-caption">
        Fig. 1 — ASTRO-USA functional flow diagram (ICES-2026-251)
        &nbsp;·&nbsp; Drag to pan &nbsp;·&nbsp; Ctrl + scroll or toolbar to zoom
        &nbsp;·&nbsp; Click any node for details &nbsp;·&nbsp; Use key above to toggle systems
      </p>

      <aside
        className={`astro-diagram-panel${activeNode ? ' open' : ''}`}
        aria-label="Node details"
        aria-hidden={!activeNode}
      >
        <button className="astro-diagram-panel-close" onClick={closePanel} aria-label="Close details panel">
          <i className="fas fa-times" aria-hidden="true" />
        </button>
        {activeNode && (
          <>
            <div className="diagram-panel-icon" aria-hidden="true">
              <i className="fas fa-info-circle" />
            </div>
            <h5 className="diagram-panel-title">{activeNode}</h5>
            <p className="diagram-panel-desc">
              {NODE_DESCRIPTIONS[activeNode] || 'No additional description available for this node.'}
            </p>
          </>
        )}
      </aside>

      {activeNode && (
        <div className="astro-diagram-overlay" onClick={closePanel} aria-hidden="true" />
      )}
    </div>
  );
};

export default AstroFlowDiagram;
