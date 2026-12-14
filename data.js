window.HCR = window.HCR || {};

(function (HCR) {
  const STORAGE_KEY = 'rishuraj_games_save_v3';

  const RAW_VEHICLES = [
    // ==================== TIER 4: STARTER & FUN RIDES ====================
    {
      id: 'bmx_bike', tier: 'Tier 4', name: 'BMX / Mountain Bicycle',
      category: 'Starter Ride', inrValue: '₹92,430', cost: 0,
      color: '#ef4444', accent: '#f8fafc', wheelRadius: 19, wheelBase: 78, chassisWidth: 98, chassisHeight: 34,
      driverOffset: { x: -4, y: -32 }, style: 'bmx', mass: 0.62, airTorque: 1.45,
      desc: 'Lightweight starter mountain bicycle. Nimble in the air — pedal your way to bigger rides!'
    },
    {
      id: 'unicycle', tier: 'Tier 4', name: 'Electric Unicycle / OneWheel',
      category: 'Quirky / Stunt', inrValue: '₹1.85 Lakh', cost: 10000,
      color: '#38bdf8', accent: '#0f172a', wheelRadius: 20, wheelBase: 36, chassisWidth: 62, chassisHeight: 22,
      driverOffset: { x: 0, y: -28 }, style: 'unicycle', mass: 0.58, airTorque: 1.50,
      desc: 'Self-balancing single-wheel electric stunt board for ultra-agile riders.'
    },
    {
      id: 'vespa_scooter', tier: 'Tier 4', name: 'Vespa Retro Scooter',
      category: 'Two-Wheeler', inrValue: '₹4.16 Lakh', cost: 15000,
      color: '#38bdf8', accent: '#f8fafc', wheelRadius: 14, wheelBase: 76, chassisWidth: 96, chassisHeight: 34,
      driverOffset: { x: -6, y: -30 }, style: 'vespa', mass: 0.70, airTorque: 1.38,
      desc: 'Classic Italian step-through retro scooter with curved leg shield and spare wheel.'
    },
    {
      id: 'gokart', tier: 'Tier 4', name: 'Racing Go-Kart',
      category: 'Arcade Racer', inrValue: '₹3.20 Lakh', cost: 22000,
      color: '#ef4444', accent: '#f8fafc', wheelRadius: 13, wheelBase: 74, chassisWidth: 98, chassisHeight: 24,
      driverOffset: { x: -4, y: -22 }, style: 'gokart', mass: 0.68, airTorque: 1.35,
      desc: 'Low-slung tubular racing kart with instant acceleration and razor-sharp response.'
    },
    {
      id: 'quad_atv', tier: 'Tier 4', name: 'Quad Bike (ATV)',
      category: 'Off-Road Bike', inrValue: '₹8.32 Lakh', cost: 28000,
      color: '#22c55e', accent: '#1e293b', wheelRadius: 18, wheelBase: 82, chassisWidth: 104, chassisHeight: 34,
      driverOffset: { x: -2, y: -32 }, style: 'quad', mass: 0.78, airTorque: 1.32,
      desc: 'Four-wheel all-terrain quad with wide knobby tires and agile suspension.'
    },
    {
      id: 'dirt_bike', tier: 'Tier 4', name: 'Motocross Dirt Bike',
      category: 'Two-Wheeler', inrValue: '₹9.24 Lakh', cost: 45000,
      color: '#f97316', accent: '#0f172a', wheelRadius: 21, wheelBase: 88, chassisWidth: 108, chassisHeight: 32,
      driverOffset: { x: -4, y: -34 }, style: 'dirtbike', mass: 0.72, airTorque: 1.42,
      desc: 'High-fender motocross racer built for big jumps and fast backflips.'
    },
    {
      id: 'golf_cart', tier: 'Tier 4', name: 'Custom Golf Cart',
      category: 'Quirky / Fun', inrValue: '₹13.86 Lakh', cost: 68000,
      color: '#f8fafc', accent: '#10b981', wheelRadius: 15, wheelBase: 86, chassisWidth: 112, chassisHeight: 48,
      driverOffset: { x: -4, y: -28 }, style: 'golfcart', mass: 0.85, airTorque: 1.15,
      desc: 'Quirky canopy-topped electric cruiser with surprisingly punchy torque.'
    },
    {
      id: 'baggage_tug', tier: 'Tier 4', name: 'Airport Baggage Tug',
      category: 'Utility Tractor', inrValue: '₹18.50 Lakh', cost: 80000,
      color: '#facc15', accent: '#1e293b', wheelRadius: 16, wheelBase: 82, chassisWidth: 108, chassisHeight: 38,
      driverOffset: { x: -12, y: -26 }, style: 'tug', mass: 1.15, airTorque: 0.95,
      desc: 'Low, heavy-torque airport tow tractor built to haul massive loads uphill.'
    },
    {
      id: 'chopper_bike', tier: 'Tier 4', name: 'Chopper Cruiser Bike',
      category: 'Two-Wheeler', inrValue: '₹23.11 Lakh', cost: 95000,
      color: '#1e293b', accent: '#f59e0b', wheelRadius: 20, wheelBase: 102, chassisWidth: 124, chassisHeight: 32,
      driverOffset: { x: -12, y: -30 }, style: 'chopper', mass: 0.84, airTorque: 1.26,
      desc: 'Harley-style cruiser with raked-out front forks, ape-hanger bars, and chrome exhaust.'
    },
    {
      id: 'forklift', tier: 'Tier 4', name: 'Warehouse Forklift',
      category: 'Industrial Lifter', inrValue: '₹22.00 Lakh', cost: 115000,
      color: '#f97316', accent: '#0f172a', wheelRadius: 16, wheelBase: 82, chassisWidth: 116, chassisHeight: 50,
      driverOffset: { x: -8, y: -32 }, style: 'forklift', mass: 1.20, airTorque: 0.92,
      desc: 'Counterweighted industrial lifter with vertical mast and steel front forks.'
    },
    {
      id: 'dune_buggy', tier: 'Tier 4', name: 'Dune Buggy',
      category: 'Off-Road / Jumps', inrValue: '₹41.59 Lakh', cost: 135000,
      color: '#eab308', accent: '#0f172a', wheelRadius: 22, wheelBase: 98, chassisWidth: 122, chassisHeight: 40,
      driverOffset: { x: -4, y: -28 }, style: 'buggy', mass: 0.88, airTorque: 1.28,
      desc: 'Tubular roll-cage desert buggy engineered for massive air and rough dunes.'
    },
    {
      id: 'suzuki_jimny', tier: 'Tier 4', name: 'Suzuki Jimny',
      category: 'Compact 4x4', inrValue: '₹14.50 Lakh', cost: 160000,
      color: '#84cc16', accent: '#0f172a', wheelRadius: 20, wheelBase: 88, chassisWidth: 118, chassisHeight: 44,
      driverOffset: { x: -6, y: -30 }, style: 'jimny', mass: 0.96, airTorque: 1.10,
      desc: 'Lightweight, boxy Japanese mountain-climbing 4x4 with short overhangs.'
    },
    {
      id: 'hovercraft', tier: 'Tier 4', name: 'Hovercraft',
      category: 'Amphibious / Special', inrValue: '₹69.32 Lakh', cost: 190000,
      color: '#0ea5e9', accent: '#facc15', wheelRadius: 16, wheelBase: 108, chassisWidth: 140, chassisHeight: 44,
      driverOffset: { x: 8, y: -28 }, style: 'hovercraft', mass: 0.92, airTorque: 1.12,
      desc: 'Inflated air-cushion skirt with rear ducted fan that glides smoothly over bumps.'
    },
    {
      id: 'road_roller', tier: 'Tier 4', name: 'Road Roller (Steamroller)',
      category: 'Heavy Construction', inrValue: '₹55.00 Lakh', cost: 225000,
      color: '#eab308', accent: '#334155', wheelRadius: 24, wheelBase: 102, chassisWidth: 138, chassisHeight: 54,
      driverOffset: { x: -18, y: -34 }, style: 'roller', mass: 1.50, airTorque: 0.80,
      desc: 'Massive steel-drum construction roller that flattens rough terrain.'
    },

    // ==================== TIER 3: COMMERCIAL, PERFORMANCE & OFF-ROAD ====================
    {
      id: 'cybertruck', tier: 'Tier 3', name: 'Tesla Cybertruck',
      category: 'Electric Truck', inrValue: '₹92.43 Lakh', cost: 260000,
      color: '#cbd5e1', accent: '#38bdf8', wheelRadius: 24, wheelBase: 114, chassisWidth: 148, chassisHeight: 46,
      driverOffset: { x: 4, y: -34 }, style: 'cybertruck', mass: 1.15, airTorque: 0.98,
      desc: 'Angular stainless-steel Cyberbeast wedge with full-width LED lightbar.'
    },
    {
      id: 'delorean', tier: 'Tier 3', name: 'DeLorean DMC-12',
      category: 'Classic Icon', inrValue: '₹78.00 Lakh', cost: 300000,
      color: '#cbd5e1', accent: '#38bdf8', wheelRadius: 19, wheelBase: 100, chassisWidth: 136, chassisHeight: 33,
      driverOffset: { x: -2, y: -24 }, style: 'delorean', mass: 0.96, airTorque: 1.12,
      desc: 'Brushed stainless-steel gull-wing time-machine icon with rear louver deck.'
    },
    {
      id: 'hummer_ev', tier: 'Tier 3', name: 'GMC Hummer EV',
      category: 'Electric Supertruck', inrValue: '₹97.05 Lakh', cost: 340000,
      color: '#f8fafc', accent: '#0f172a', wheelRadius: 25, wheelBase: 112, chassisWidth: 146, chassisHeight: 48,
      driverOffset: { x: 2, y: -34 }, style: 'hummer', mass: 1.22, airTorque: 0.95,
      desc: 'Massive electric supertruck with 35-inch off-road tires and boxy muscular stance.'
    },
    {
      id: 'jaguar_ftype', tier: 'Tier 3', name: 'Jaguar F-Type R',
      category: 'Sports Car', inrValue: '₹1.02 Crore', cost: 430000,
      color: '#047857', accent: '#e2e8f0', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 34,
      driverOffset: { x: -10, y: -24 }, style: 'sportscoupe', mass: 0.96, airTorque: 1.10,
      desc: 'Long-hood British V8 grand tourer with sleek fastback roofline.'
    },
    {
      id: 'peugeot_205', tier: 'Tier 3', name: 'Peugeot 205 Turbo 16',
      category: 'Group B Rally', inrValue: '₹1.15 Crore', cost: 480000,
      color: '#f8fafc', accent: '#2563eb', wheelRadius: 19, wheelBase: 94, chassisWidth: 126, chassisHeight: 36,
      driverOffset: { x: -4, y: -26 }, style: 'rallyhatch', mass: 0.90, airTorque: 1.18,
      desc: 'Lightweight mid-engine French Group B rally rocket with wide box arches.'
    },
    {
      id: 'corvette_z06', tier: 'Tier 3', name: 'Chevrolet Corvette Z06',
      category: 'American Supercar', inrValue: '₹1.04 Crore', cost: 540000,
      color: '#facc15', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 140, chassisHeight: 32,
      driverOffset: { x: 2, y: -24 }, style: 'midsuper', mass: 0.94, airTorque: 1.12,
      desc: 'Mid-engine American flat-plane V8 supercar with sharp side boomerang intake.'
    },
    {
      id: 'lancia_delta', tier: 'Tier 3', name: 'Lancia Delta HF Integrale',
      category: 'Rally Legend', inrValue: '₹1.25 Crore', cost: 610000,
      color: '#f8fafc', accent: '#dc2626', wheelRadius: 19, wheelBase: 96, chassisWidth: 128, chassisHeight: 37,
      driverOffset: { x: -4, y: -26 }, style: 'rallyhatch', mass: 0.92, airTorque: 1.16,
      desc: 'Championship-winning Italian AWD rally hatchback with Martini stripes.'
    },
    {
      id: 'nissan_gtr', tier: 'Tier 3', name: 'Nissan GT-R (R35)',
      category: 'Sports Car', inrValue: '₹1.12 Crore', cost: 670000,
      color: '#94a3b8', accent: '#ef4444', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 36,
      driverOffset: { x: -4, y: -26 }, style: 'gtr', mass: 1.00, airTorque: 1.08,
      desc: 'Godzilla AWD twin-turbo icon with muscular fenders and rear GT wing.'
    },
    {
      id: 'subaru_wrx', tier: 'Tier 3', name: 'Subaru WRX STI',
      category: 'Rally Sedan', inrValue: '₹95.00 Lakh', cost: 740000,
      color: '#1d4ed8', accent: '#facc15', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 36,
      driverOffset: { x: -4, y: -26 }, style: 'rallysedan', mass: 0.96, airTorque: 1.12,
      desc: 'World Rally Blue AWD icon with gold wheels, hood scoop, and tall STI wing.'
    },
    {
      id: 'bmw_m4_csl', tier: 'Tier 3', name: 'BMW M4 CSL',
      category: 'Sports Coupe', inrValue: '₹1.29 Crore', cost: 820000,
      color: '#475569', accent: '#ef4444', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 36,
      driverOffset: { x: -4, y: -26 }, style: 'sportscoupe', mass: 0.96, airTorque: 1.10,
      desc: 'Track-focused M coupe with carbon ducktail trunk and red accent stripes.'
    },
    {
      id: 'evo_ix', tier: 'Tier 3', name: 'Mitsubishi Lancer Evo IX',
      category: 'Rally Sedan', inrValue: '₹98.00 Lakh', cost: 900000,
      color: '#dc2626', accent: '#0f172a', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 36,
      driverOffset: { x: -4, y: -26 }, style: 'rallysedan', mass: 0.96, airTorque: 1.12,
      desc: 'High-torque turbocharged 4G63 rally weapon with carbon rear wing.'
    },
    {
      id: 'sherp_atv', tier: 'Tier 3', name: 'Sherp ATV',
      category: 'Amphibious Off-Road', inrValue: '₹1.39 Crore', cost: 990000,
      color: '#84cc16', accent: '#0f172a', wheelRadius: 31, wheelBase: 86, chassisWidth: 112, chassisHeight: 50,
      driverOffset: { x: 10, y: -32 }, style: 'sherp', mass: 1.10, airTorque: 1.05,
      desc: 'Russian amphibious beast dominated by colossal 63-inch self-inflating paddle tires.'
    },
    {
      id: 'defender_110', tier: 'Tier 3', name: 'Land Rover Defender 110',
      category: 'British 4x4', inrValue: '₹1.35 Crore', cost: 1080000,
      color: '#065f46', accent: '#f8fafc', wheelRadius: 23, wheelBase: 110, chassisWidth: 146, chassisHeight: 48,
      driverOffset: { x: -2, y: -34 }, style: 'gwagon', mass: 1.18, airTorque: 0.98,
      desc: 'Classic British expedition off-roader built for deep mud and boulders.'
    },
    {
      id: 'volvo_polestar', tier: 'Tier 3', name: 'Volvo XC90 / Polestar 1',
      category: 'Luxury / Hybrid', inrValue: '₹1.43 Crore', cost: 1180000,
      color: '#cbd5e1', accent: '#f59e0b', wheelRadius: 20, wheelBase: 106, chassisWidth: 142, chassisHeight: 42,
      driverOffset: { x: -4, y: -28 }, style: 'luxsuv', mass: 1.08, airTorque: 1.02,
      desc: 'Scandinavian hybrid flagship with Thor-hammer headlights and clean proportions.'
    },
    {
      id: 'jeep_rubicon', tier: 'Tier 3', name: 'Jeep Wrangler Rubicon 392',
      category: 'Rock Crawler', inrValue: '₹1.40 Crore', cost: 1280000,
      color: '#f97316', accent: '#0f172a', wheelRadius: 24, wheelBase: 106, chassisWidth: 142, chassisHeight: 48,
      driverOffset: { x: -4, y: -34 }, style: 'gwagon', mass: 1.16, airTorque: 1.00,
      desc: 'Hemi V8 rock-crawling 4x4 with massive suspension flex and knobby tires.'
    },
    {
      id: 'escalade_v', tier: 'Tier 3', name: 'Cadillac Escalade-V',
      category: 'Performance SUV', inrValue: '₹1.43 Crore', cost: 1390000,
      color: '#0f172a', accent: '#cbd5e1', wheelRadius: 23, wheelBase: 116, chassisWidth: 152, chassisHeight: 50,
      driverOffset: { x: 2, y: -34 }, style: 'luxsuv', mass: 1.24, airTorque: 0.92,
      desc: 'Full-size supercharged V8 American luxury SUV with imposing upright stance.'
    },
    {
      id: 'land_cruiser', tier: 'Tier 3', name: 'Toyota Land Cruiser 300',
      category: 'Expedition SUV', inrValue: '₹2.10 Crore', cost: 1500000,
      color: '#f8fafc', accent: '#334155', wheelRadius: 23, wheelBase: 112, chassisWidth: 148, chassisHeight: 48,
      driverOffset: { x: -2, y: -34 }, style: 'luxsuv', mass: 1.22, airTorque: 0.95,
      desc: 'Legendary full-size twin-turbo expedition SUV engineered to survive anything.'
    },
    {
      id: 'tractor', tier: 'Tier 3', name: 'Heavy Farming Tractor',
      category: 'Agriculture / Torque', inrValue: '₹1.48 Crore', cost: 1620000,
      color: '#16a34a', accent: '#facc15', wheelRadius: 24, wheelBase: 98, chassisWidth: 128, chassisHeight: 52,
      driverOffset: { x: -12, y: -36 }, style: 'tractor', mass: 1.28, airTorque: 0.90,
      desc: 'Unstoppable agricultural torque monster with huge rear lugged wheel and vertical exhaust.'
    },
    {
      id: 'raptor_r', tier: 'Tier 3', name: 'Ford F-150 Raptor R',
      category: 'Trophy Truck', inrValue: '₹1.95 Crore', cost: 1750000,
      color: '#0284c7', accent: '#0f172a', wheelRadius: 25, wheelBase: 118, chassisWidth: 154, chassisHeight: 46,
      driverOffset: { x: 4, y: -34 }, style: 'raptor', mass: 1.22, airTorque: 0.98,
      desc: 'Supercharged V8 desert-jumping trophy pickup truck with Fox live-valve shocks.'
    },
    {
      id: 'audi_r8', tier: 'Tier 3', name: 'Audi R8 V10',
      category: 'Supercar', inrValue: '₹1.48 Crore', cost: 1880000,
      color: '#e2e8f0', accent: '#1e293b', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 32,
      driverOffset: { x: 2, y: -24 }, style: 'audir8', mass: 0.96, airTorque: 1.12,
      desc: 'Iconic naturally aspirated V10 supercar with signature vertical carbon sideblade.'
    },
    {
      id: 'ariel_nomad', tier: 'Tier 3', name: 'Ariel Nomad',
      category: 'Exoskeleton Buggy', inrValue: '₹1.55 Crore', cost: 2020000,
      color: '#f97316', accent: '#0f172a', wheelRadius: 22, wheelBase: 98, chassisWidth: 124, chassisHeight: 42,
      driverOffset: { x: -2, y: -28 }, style: 'nomad', mass: 0.84, airTorque: 1.26,
      desc: 'British tubular exoskeleton off-road buggy with extreme suspension travel.'
    },
    {
      id: 'honda_nsx', tier: 'Tier 3', name: 'Honda (Acura) NSX',
      category: 'Hybrid Supercar', inrValue: '₹1.57 Crore', cost: 2150000,
      color: '#dc2626', accent: '#0f172a', wheelRadius: 19, wheelBase: 102, chassisWidth: 138, chassisHeight: 32,
      driverOffset: { x: 2, y: -24 }, style: 'midsuper', mass: 0.96, airTorque: 1.12,
      desc: 'Precision Japanese twin-turbo hybrid supercar with flying C-pillar buttresses.'
    },
    {
      id: 'ambulance', tier: 'Tier 3', name: 'Emergency Ambulance',
      category: 'Emergency Services Van', inrValue: '₹1.66 Crore', cost: 2450000,
      color: '#f8fafc', accent: '#ef4444', wheelRadius: 21, wheelBase: 116, chassisWidth: 152, chassisHeight: 56,
      driverOffset: { x: 30, y: -34 }, style: 'ambulance', mass: 1.26, airTorque: 0.88,
      desc: 'Fully equipped emergency rescue van with flashing roof lightbar and red cross.'
    },
    {
      id: 'g_wagon', tier: 'Tier 3', name: 'Mercedes-AMG G 63',
      category: 'Luxury Off-Roader', inrValue: '₹1.71 Crore', cost: 2780000,
      color: '#18181b', accent: '#ef4444', wheelRadius: 24, wheelBase: 106, chassisWidth: 142, chassisHeight: 50,
      driverOffset: { x: -4, y: -34 }, style: 'gwagon', mass: 1.20, airTorque: 0.96,
      desc: 'Iconic boxy G-Wagon with side-exit exhausts, round headlights, and rear spare wheel.'
    },

    // ==================== TIER 2: HEAVY DUTY, SUPERCARS & LUXURY ====================
    {
      id: 'snowcat', tier: 'Tier 2', name: 'Snowcat Tracked Vehicle',
      category: 'Extreme Terrain', inrValue: '₹1.85 Crore', cost: 3150000,
      color: '#ef4444', accent: '#f8fafc', wheelRadius: 20, wheelBase: 114, chassisWidth: 150, chassisHeight: 50,
      driverOffset: { x: 18, y: -32 }, style: 'snowcat', mass: 1.28, airTorque: 0.90,
      desc: 'Tracked alpine snow groomer with front plow blade and bogie-wheel tread pods.'
    },
    {
      id: 'tatra_813', tier: 'Tier 2', name: 'Tatra 813 (8x8)',
      category: '8x8 Military Truck', inrValue: '₹3.10 Crore', cost: 3350000,
      color: '#4d7c0f', accent: '#1e293b', wheelRadius: 23, wheelBase: 136, chassisWidth: 178, chassisHeight: 60,
      driverOffset: { x: 48, y: -36 }, style: 'tatra8x8', mass: 1.52, airTorque: 0.84,
      desc: 'Massive 8-wheel-drive Czech military beast that crawls over giant boulders.'
    },
    {
      id: 'volvo_vnl', tier: 'Tier 2', name: 'Volvo VNL 860 Semi-Truck',
      category: '18-Wheeler Truck', inrValue: '₹1.85 Crore', cost: 3550000,
      color: '#1d4ed8', accent: '#e2e8f0', wheelRadius: 24, wheelBase: 128, chassisWidth: 168, chassisHeight: 62,
      driverOffset: { x: 18, y: -36 }, style: 'semitruck', mass: 1.45, airTorque: 0.82,
      desc: 'Long-haul American sleeper cab tractor with chrome exhaust stacks and heavy stance.'
    },
    {
      id: 'yangwang_u9', tier: 'Tier 2', name: 'BYD Yangwang U9',
      category: 'Electric Supercar', inrValue: '₹2.13 Crore', cost: 3980000,
      color: '#a855f7', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 142, chassisHeight: 33,
      driverOffset: { x: 2, y: -24 }, style: 'midsuper', mass: 0.98, airTorque: 1.12,
      desc: 'Quad-motor electric supercar with active suspension and swan-neck carbon wing.'
    },
    {
      id: 'maybach_s680', tier: 'Tier 2', name: 'Mercedes-Maybach S 680',
      category: 'Ultra-Luxury Sedan', inrValue: '₹2.17 Crore', cost: 4450000,
      color: '#0f172a', accent: '#d6d3d1', wheelRadius: 19, wheelBase: 114, chassisWidth: 152, chassisHeight: 38,
      driverOffset: { x: -4, y: -26 }, style: 'maybach', mass: 1.12, airTorque: 1.00,
      desc: 'Two-tone V12 ultra-luxury limousine with signature chrome B-pillar and monoblock wheels.'
    },
    {
      id: 'maserati_mc20', tier: 'Tier 2', name: 'Maserati MC20',
      category: 'Supercar', inrValue: '₹2.22 Crore', cost: 4950000,
      color: '#f8fafc', accent: '#2563eb', wheelRadius: 19, wheelBase: 104, chassisWidth: 140, chassisHeight: 32,
      driverOffset: { x: 2, y: -24 }, style: 'midsuper', mass: 0.94, airTorque: 1.14,
      desc: 'Italian Nettuno V6 supercar with clean sculpted flanks and butterfly doors.'
    },
    {
      id: 'porsche_gt3rs', tier: 'Tier 2', name: 'Porsche 911 GT3 RS',
      category: 'Track Supercar', inrValue: '₹2.26 Crore', cost: 5500000,
      color: '#f8fafc', accent: '#ef4444', wheelRadius: 19, wheelBase: 100, chassisWidth: 138, chassisHeight: 34,
      driverOffset: { x: -4, y: -25 }, style: 'porsche911', mass: 0.92, airTorque: 1.16,
      desc: 'Iconic 911 silhouette with front fender louvers and towering swan-neck DRS rear wing.'
    },
    {
      id: 'bentley_gt', tier: 'Tier 2', name: 'Bentley Continental GT',
      category: 'Luxury GT', inrValue: '₹2.31 Crore', cost: 6100000,
      color: '#065f46', accent: '#cbd5e1', wheelRadius: 20, wheelBase: 108, chassisWidth: 146, chassisHeight: 37,
      driverOffset: { x: -8, y: -26 }, style: 'sportscoupe', mass: 1.08, airTorque: 1.04,
      desc: 'Muscular British W12 grand tourer with sculpted rear haunches and matrix grille.'
    },
    {
      id: 'monster_truck', tier: 'Tier 2', name: 'Monster Truck',
      category: 'Extreme Off-Road', inrValue: '₹2.31 Crore', cost: 6750000,
      color: '#16a34a', accent: '#a855f7', wheelRadius: 32, wheelBase: 106, chassisWidth: 138, chassisHeight: 44,
      driverOffset: { x: 0, y: -38 }, style: 'monster', mass: 1.25, airTorque: 1.10,
      desc: 'Grave Digger-style lifted pickup on a tubular frame with colossal 66-inch tires.'
    },
    {
      id: 'jet_dragster', tier: 'Tier 2', name: 'Jet-Powered Dragster',
      category: 'Racing / Special', inrValue: '₹2.77 Crore', cost: 7450000,
      color: '#dc2626', accent: '#fbbf24', wheelRadius: 17, wheelBase: 130, chassisWidth: 168, chassisHeight: 28,
      driverOffset: { x: 4, y: -22 }, style: 'dragster', mass: 0.85, airTorque: 1.20,
      desc: 'Needle-nose turbine rocket sled with rear jet exhaust flame and blistering speed.'
    },
    {
      id: 'bulldozer_jcb', tier: 'Tier 2', name: 'Bulldozer / Heavy JCB',
      category: 'Construction', inrValue: '₹3.24 Crore', cost: 8200000,
      color: '#eab308', accent: '#0f172a', wheelRadius: 23, wheelBase: 104, chassisWidth: 144, chassisHeight: 54,
      driverOffset: { x: -4, y: -36 }, style: 'jcb', mass: 1.38, airTorque: 0.86,
      desc: 'Yellow construction beast with front loader bucket and articulated rear backhoe arm.'
    },
    {
      id: 'cullinan', tier: 'Tier 2', name: 'Rolls-Royce Cullinan',
      category: 'Ultra-Luxury SUV', inrValue: '₹3.70 Crore', cost: 9000000,
      color: '#1e1b4b', accent: '#e2e8f0', wheelRadius: 23, wheelBase: 116, chassisWidth: 154, chassisHeight: 50,
      driverOffset: { x: -2, y: -34 }, style: 'cullinan', mass: 1.26, airTorque: 0.94,
      desc: 'Regal high-sided luxury SUV with vertical Pantheon grille and Spirit of Ecstasy.'
    },
    {
      id: 'big_bus', tier: 'Tier 2', name: 'Double-Decker / School Bus',
      category: 'Heavy Transport', inrValue: '₹4.16 Crore', cost: 9900000,
      color: '#f59e0b', accent: '#0f172a', wheelRadius: 23, wheelBase: 132, chassisWidth: 174, chassisHeight: 68,
      driverOffset: { x: 54, y: -30 }, style: 'bus', mass: 1.48, airTorque: 0.80,
      desc: 'Towering heavy transport bus with panoramic passenger windows and unstoppable momentum.'
    },
    {
      id: 'aventador_svj', tier: 'Tier 2', name: 'Lamborghini Aventador SVJ',
      category: 'Supercar', inrValue: '₹4.81 Crore', cost: 10900000,
      color: '#84cc16', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 144, chassisHeight: 31,
      driverOffset: { x: 2, y: -23 }, style: 'aventador', mass: 0.95, airTorque: 1.15,
      desc: 'Razor-sharp wedge silhouette with hexagonal intakes, Y-vents, and ALA rear wing.'
    },
    {
      id: 'fire_truck', tier: 'Tier 2', name: 'Fire Truck (Rescue Rig)',
      category: 'Emergency Services / Heavy', inrValue: '₹7.86 Crore', cost: 12000000,
      color: '#dc2626', accent: '#e2e8f0', wheelRadius: 24, wheelBase: 132, chassisWidth: 172, chassisHeight: 60,
      driverOffset: { x: 48, y: -34 }, style: 'firetruck', mass: 1.44, airTorque: 0.85,
      desc: 'Heavy-duty emergency rescue rig with extendable roof ladder and flashing beacons.'
    },

    // ==================== TIER 1: ULTRA-EXCLUSIVE & SPACE-AGE ====================
    {
      id: 'f1_car', tier: 'Tier 1', name: 'Formula 1 (F1) Race Car',
      category: 'Open-Wheel Track', inrValue: '₹12.50 Crore', cost: 12800000,
      color: '#dc2626', accent: '#0f172a', wheelRadius: 19, wheelBase: 118, chassisWidth: 156, chassisHeight: 28,
      driverOffset: { x: 0, y: -22 }, style: 'f1', mass: 0.78, airTorque: 1.24,
      desc: 'Open-wheel Formula 1 monster with Halo cockpit, front wing, and massive downforce.'
    },
    {
      id: 'mclaren_p1', tier: 'Tier 1', name: 'McLaren P1',
      category: 'Hypercar', inrValue: '₹10.63 Crore', cost: 13500000,
      color: '#f97316', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 142, chassisHeight: 31,
      driverOffset: { x: 2, y: -23 }, style: 'hyper_aero', mass: 0.90, airTorque: 1.18,
      desc: 'Shrink-wrapped hybrid hypercar with deep door air channels and active rear wing.'
    },
    {
      id: 'laferrari', tier: 'Tier 1', name: 'Ferrari LaFerrari',
      category: 'Hypercar', inrValue: '₹13.13 Crore', cost: 15000000,
      color: '#dc2626', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 144, chassisHeight: 31,
      driverOffset: { x: 2, y: -23 }, style: 'laferrari', mass: 0.90, airTorque: 1.18,
      desc: 'Iconic Maranello V12 hybrid hypercar with F1 nose and sculpted side air scoops.'
    },
    {
      id: 'ssc_tuatara', tier: 'Tier 1', name: 'SSC Tuatara',
      category: 'Hypercar', inrValue: '₹18.49 Crore', cost: 16800000,
      color: '#f8fafc', accent: '#0f172a', wheelRadius: 19, wheelBase: 106, chassisWidth: 146, chassisHeight: 30,
      driverOffset: { x: 4, y: -23 }, style: 'tuatara', mass: 0.88, airTorque: 1.20,
      desc: 'Fighter-jet-canopy 300mph hypercar with twin rear winglets and teardrop fuselage.'
    },
    {
      id: 'lotus_evija', tier: 'Tier 1', name: 'Lotus Evija',
      category: 'Electric Hypercar', inrValue: '₹19.41 Crore', cost: 18800000,
      color: '#facc15', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 142, chassisHeight: 31,
      driverOffset: { x: 2, y: -23 }, style: 'hyper_aero', mass: 0.90, airTorque: 1.18,
      desc: '2,000hp all-electric British hypercar with dramatic Venturi rear tunnels.'
    },
    {
      id: 'rimac_nevera', tier: 'Tier 1', name: 'Rimac Nevera',
      category: 'Electric Hypercar', inrValue: '₹22.18 Crore', cost: 21000000,
      color: '#0284c7', accent: '#e2e8f0', wheelRadius: 19, wheelBase: 106, chassisWidth: 144, chassisHeight: 32,
      driverOffset: { x: 2, y: -23 }, style: 'nevera', mass: 0.94, airTorque: 1.16,
      desc: 'Record-shattering quad-motor electric hypercar with signature necktie side intake.'
    },
    {
      id: 'apollo_ie', tier: 'Tier 1', name: 'Apollo Intensa Emozione',
      category: 'Hypercar', inrValue: '₹24.03 Crore', cost: 23500000,
      color: '#7c3aed', accent: '#f59e0b', wheelRadius: 19, wheelBase: 106, chassisWidth: 148, chassisHeight: 32,
      driverOffset: { x: 4, y: -23 }, style: 'apollo_ie', mass: 0.88, airTorque: 1.20,
      desc: 'Extreme carbon V12 hypercar with shark nose, dorsal fin, and towering swan-neck wing.'
    },
    {
      id: 'zenvo_tsrs', tier: 'Tier 1', name: 'Zenvo TSR-S',
      category: 'Hypercar', inrValue: '₹24.96 Crore', cost: 26200000,
      color: '#ef4444', accent: '#0f172a', wheelRadius: 19, wheelBase: 104, chassisWidth: 144, chassisHeight: 32,
      driverOffset: { x: 2, y: -23 }, style: 'zenvo', mass: 0.90, airTorque: 1.18,
      desc: 'Danish hypercar featuring the famous tilting Centripetal Wing and LMP1 roof scoop.'
    },
    {
      id: 'venom_f5', tier: 'Tier 1', name: 'Hennessey Venom F5',
      category: 'Hypercar', inrValue: '₹27.73 Crore', cost: 29200000,
      color: '#facc15', accent: '#0f172a', wheelRadius: 19, wheelBase: 106, chassisWidth: 146, chassisHeight: 31,
      driverOffset: { x: 2, y: -23 }, style: 'hyper_aero', mass: 0.88, airTorque: 1.20,
      desc: '6.6L twin-turbo V8 Fury hypercar built to shatter 300+ mph barriers.'
    },
    {
      id: 'hoverbike', tier: 'Tier 1', name: 'Sci-Fi Hoverbike',
      category: 'Futuristic Thruster', inrValue: '₹28.00 Crore', cost: 31000000,
      color: '#0f172a', accent: '#22d3ee', wheelRadius: 18, wheelBase: 96, chassisWidth: 128, chassisHeight: 34,
      driverOffset: { x: -2, y: -30 }, style: 'hoverbike', mass: 0.76, airTorque: 1.32,
      desc: 'Futuristic twin-thruster hoverbike with glowing cyan anti-gravity pods.'
    },
    {
      id: 'valkyrie', tier: 'Tier 1', name: 'Aston Martin Valkyrie',
      category: 'Hypercar', inrValue: '₹29.58 Crore', cost: 32500000,
      color: '#059669', accent: '#a3e635', wheelRadius: 19, wheelBase: 106, chassisWidth: 146, chassisHeight: 30,
      driverOffset: { x: 6, y: -22 }, style: 'valkyrie', mass: 0.84, airTorque: 1.24,
      desc: 'Newey-designed F1-canopy hypercar with open underbody Venturi tunnels.'
    },
    {
      id: 'jesko_absolut', tier: 'Tier 1', name: 'Koenigsegg Jesko Absolut',
      category: 'Hypercar', inrValue: '₹31.43 Crore', cost: 36000000,
      color: '#64748b', accent: '#f97316', wheelRadius: 19, wheelBase: 108, chassisWidth: 150, chassisHeight: 31,
      driverOffset: { x: 6, y: -23 }, style: 'jesko', mass: 0.88, airTorque: 1.22,
      desc: 'Ultra-low-drag teardrop fuselage with twin fighter-jet tail fins and aero wheel covers.'
    },
    {
      id: 'pagani_huayra_r', tier: 'Tier 1', name: 'Pagani Huayra R',
      category: 'Hypercar', inrValue: '₹32.35 Crore', cost: 40000000,
      color: '#1e293b', accent: '#cbd5e1', wheelRadius: 19, wheelBase: 106, chassisWidth: 148, chassisHeight: 31,
      driverOffset: { x: 4, y: -23 }, style: 'pagani', mass: 0.86, airTorque: 1.22,
      desc: 'Exposed carbo-titanium track masterpiece with front louvers and sculpted rear wing.'
    },
    {
      id: 'bugatti_chiron_ss', tier: 'Tier 1', name: 'Bugatti Chiron Super Sport',
      category: 'Hypercar', inrValue: '₹36.05 Crore', cost: 44500000,
      color: '#ea580c', accent: '#0f172a', wheelRadius: 20, wheelBase: 108, chassisWidth: 150, chassisHeight: 34,
      driverOffset: { x: 0, y: -25 }, style: 'chiron', mass: 0.96, airTorque: 1.15,
      desc: 'Iconic Bugatti C-line two-tone body with stretched 25cm longtail W16 rear.'
    },
    {
      id: 'gyrocopter', tier: 'Tier 1', name: 'Gyrocopter / Mini Autogyro',
      category: 'Rotorcraft', inrValue: '₹42.00 Crore', cost: 47000000,
      color: '#facc15', accent: '#0f172a', wheelRadius: 16, wheelBase: 94, chassisWidth: 134, chassisHeight: 48,
      driverOffset: { x: 4, y: -26 }, style: 'gyro', mass: 0.80, airTorque: 1.36,
      desc: 'Open-cockpit rotorcraft with overhead rotor blades that hops across steep chasms.'
    },
    {
      id: 'military_tank', tier: 'Tier 1', name: 'Military Tank (M1 Abrams)',
      category: 'Heavy Armor', inrValue: '₹55.46 Crore+', cost: 50000000,
      color: '#6b705c', accent: '#3f4238', wheelRadius: 22, wheelBase: 126, chassisWidth: 170, chassisHeight: 58,
      driverOffset: { x: 0, y: -38 }, style: 'tank', mass: 1.55, airTorque: 0.85,
      desc: 'Armored main battle tank with continuous treads, wedge turret, and 120mm cannon.'
    },
    {
      id: 'lunar_rover', tier: 'Tier 1', name: 'Lunar / Mars Rover (NASA)',
      category: 'Sci-Fi / Space', inrValue: '₹92.43 Crore+', cost: 60000000,
      color: '#f8fafc', accent: '#f59e0b', wheelRadius: 24, wheelBase: 118, chassisWidth: 154, chassisHeight: 44,
      driverOffset: { x: 4, y: -32 }, style: 'rover', mass: 0.95, airTorque: 1.25,
      desc: 'NASA-style pressurized space rover with rocker-bogie suspension, solar array, and unbeatable climb.'
    }
  ];

  RAW_VEHICLES.sort((a, b) => a.cost - b.cost);
  HCR.VEHICLES = RAW_VEHICLES.map((v, idx) => {
    const progress = idx / (RAW_VEHICLES.length - 1);
    return {
      ...v,
      rank: RAW_VEHICLES.length - idx,
      cost: Math.round((v.cost * 10) / 2),
      baseEngine: Number((0.92 + progress * 1.25).toFixed(3)),
      baseSuspension: Number((0.94 + progress * 0.90).toFixed(3)),
      baseTires: Number((0.94 + progress * 0.96).toFixed(3)),
      baseFuelEff: Number((0.95 + progress * 0.75).toFixed(3))
    };
  });

  const RAW_STAGES = [
    { id: 'swiss_alps', name: 'Swiss Alps', subtitle: 'Interlaken & Zermatt, Switzerland', desc: 'Iconic Matterhorn snow peaks, green alpine valleys, and steep tracks.', gravity: 980, traction: 1.00, roughness: 1.00, skyTop: '#1d4e89', skyBottom: '#93c5fd', mountainFar: '#475569', mountainNear: '#1e293b', groundTop: '#16a34a', groundBody: '#57534e', weather: 'clear', theme: 'swiss_alps' },
    { id: 'mount_fuji', name: 'Mount Fuji', subtitle: 'Honshu, Japan', desc: 'Famous symmetrical snow-capped volcano framed by red Torii gates and pagodas.', gravity: 980, traction: 0.98, roughness: 1.02, skyTop: '#1e3a8a', skyBottom: '#fbcfe8', mountainFar: '#4f46e5', mountainNear: '#312e81', groundTop: '#4d7c0f', groundBody: '#3f3f46', weather: 'clear', theme: 'mount_fuji' },
    { id: 'banff', name: 'Banff National Park', subtitle: 'Lake Louise, Canada', desc: 'Turquoise glacial lakes surrounded by jagged Canadian Rocky Mountains.', gravity: 980, traction: 0.95, roughness: 1.05, skyTop: '#0369a1', skyBottom: '#bae6fd', mountainFar: '#475569', mountainNear: '#1e293b', groundTop: '#0d9488', groundBody: '#44403c', weather: 'clear', theme: 'banff' },
    { id: 'patagonia', name: 'Patagonia', subtitle: 'Torres del Paine, Chile & Argentina', desc: 'Dramatic granite towers, glaciers, and rugged Southern Andes trails.', gravity: 970, traction: 0.92, roughness: 1.10, skyTop: '#1e3a8a', skyBottom: '#7dd3fc', mountainFar: '#334155', mountainNear: '#1e293b', groundTop: '#a8a29e', groundBody: '#57534e', weather: 'clear', theme: 'patagonia' },
    { id: 'scottish_highlands', name: 'Scottish Highlands', subtitle: 'Isle of Skye, Scotland', desc: 'Misty green glens, ancient stone castles, and winding highland cliffs.', gravity: 990, traction: 0.93, roughness: 1.08, skyTop: '#334155', skyBottom: '#94a3b8', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#15803d', groundBody: '#3f3f46', weather: 'mist', theme: 'scottish_highlands' },
    { id: 'ladakh', name: 'Ladakh', subtitle: 'Khardung La & Pangong Lake, India', desc: 'High-altitude Himalayan passes, Pangong waters, and prayer flags.', gravity: 975, traction: 0.94, roughness: 1.12, skyTop: '#1d4e89', skyBottom: '#93c5fd', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#8d7b68', groundBody: '#5c4b3b', weather: 'clear', theme: 'ladakh' },
    { id: 'everest', name: 'Mount Everest Base Camp', subtitle: 'Khumbu Valley, Nepal', desc: 'Extreme rocky moraines and towering snow ridges at the roof of the world.', gravity: 960, traction: 0.86, roughness: 1.18, skyTop: '#0f172a', skyBottom: '#7dd3fc', mountainFar: '#475569', mountainNear: '#1e293b', groundTop: '#cbd5e1', groundBody: '#475569', weather: 'clear', theme: 'everest' },
    { id: 'norwegian_fjords', name: 'Norwegian Fjords', subtitle: 'Geirangerfjord & Trollstigen, Norway', desc: 'Steep coastal fjord cliffs, waterfalls, and hairpin mountain roads.', gravity: 985, traction: 0.90, roughness: 1.15, skyTop: '#1e3a8a', skyBottom: '#a5f3fc', mountainFar: '#334155', mountainNear: '#1e293b', groundTop: '#334155', groundBody: '#1e293b', weather: 'clear', theme: 'norwegian_fjords' },
    { id: 'antarctica', name: 'Antarctica', subtitle: 'Antarctic Peninsula', desc: 'Pure ice shelves, towering tabular icebergs, and penguin colonies.', gravity: 940, traction: 0.72, roughness: 1.14, skyTop: '#0c4a6e', skyBottom: '#e0f2fe', mountainFar: '#7dd3fc', mountainNear: '#38bdf8', groundTop: '#f0f9ff', groundBody: '#93c5fd', weather: 'clear', theme: 'antarctica' },
    { id: 'denali', name: 'Denali National Park', subtitle: 'Alaska, USA', desc: 'Massive snowy Alaskan wilderness and rugged tundra hills.', gravity: 965, traction: 0.82, roughness: 1.16, skyTop: '#1e293b', skyBottom: '#bae6fd', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#e2e8f0', groundBody: '#475569', weather: 'clear', theme: 'denali' },

    { id: 'grand_canyon', name: 'Grand Canyon', subtitle: 'Arizona, USA', desc: 'Deep red-rock gorges, layered cliffs, and dusty desert ledges.', gravity: 980, traction: 0.90, roughness: 1.15, skyTop: '#9a3412', skyBottom: '#fdba74', mountainFar: '#c2410c', mountainNear: '#7c2d12', groundTop: '#ea580c', groundBody: '#9a3412', weather: 'clear', theme: 'grand_canyon' },
    { id: 'salar_de_uyuni', name: 'Salar de Uyuni', subtitle: 'Salt Flats, Bolivia', desc: "World's largest salt flat turning into a giant sky mirror.", gravity: 970, traction: 0.88, roughness: 0.95, skyTop: '#0284c7', skyBottom: '#e0f2fe', mountainFar: '#94a3b8', mountainNear: '#64748b', groundTop: '#f8fafc', groundBody: '#cbd5e1', weather: 'clear', theme: 'salar_de_uyuni' },
    { id: 'cappadocia', name: 'Cappadocia', subtitle: 'Anatolia, Turkey', desc: 'Fairy-chimney rock formations filled with colorful hot air balloons.', gravity: 980, traction: 0.92, roughness: 1.10, skyTop: '#be123c', skyBottom: '#fde68a', mountainFar: '#b45309', mountainNear: '#78350f', groundTop: '#d97706', groundBody: '#78350f', weather: 'clear', theme: 'cappadocia' },
    { id: 'sahara', name: 'Sahara Desert', subtitle: 'Erg Chebbi, Morocco', desc: 'Massive golden sand dunes built for huge high-flying jumps.', gravity: 960, traction: 0.80, roughness: 1.12, skyTop: '#b45309', skyBottom: '#fde047', mountainFar: '#d97706', mountainNear: '#92400e', groundTop: '#fbbf24', groundBody: '#b45309', weather: 'clear', theme: 'sahara' },
    { id: 'monument_valley', name: 'Antelope & Monument Valley', subtitle: 'Utah / Arizona, USA', desc: 'Iconic red sandstone buttes and sweeping desert highways.', gravity: 980, traction: 0.89, roughness: 1.14, skyTop: '#9a3412', skyBottom: '#fed7aa', mountainFar: '#b91c1c', mountainNear: '#7f1d1d', groundTop: '#dc2626', groundBody: '#7f1d1d', weather: 'clear', theme: 'monument_valley' },
    { id: 'sossusvlei', name: 'Sossusvlei', subtitle: 'Namib Desert, Namibia', desc: 'Towering red sand dunes meeting stark white Deadvlei clay pans.', gravity: 965, traction: 0.78, roughness: 1.16, skyTop: '#7c2d12', skyBottom: '#fb923c', mountainFar: '#c2410c', mountainNear: '#9a3412', groundTop: '#ea580c', groundBody: '#9a3412', weather: 'clear', theme: 'sossusvlei' },
    { id: 'wadi_rum', name: 'Wadi Rum', subtitle: 'Valley of the Moon, Jordan', desc: 'Red desert sand and massive sandstone cliffs that look like Mars.', gravity: 930, traction: 0.82, roughness: 1.18, skyTop: '#7f1d1d', skyBottom: '#fca5a5', mountainFar: '#991b1b', mountainNear: '#7f1d1d', groundTop: '#b91c1c', groundBody: '#7f1d1d', weather: 'clear', theme: 'wadi_rum' },
    { id: 'uluru', name: 'Uluru (Ayers Rock)', subtitle: 'Red Centre, Australia', desc: 'Giant glowing red sandstone monolith in the Australian Outback.', gravity: 980, traction: 0.88, roughness: 1.08, skyTop: '#9a3412', skyBottom: '#fdba74', mountainFar: '#b45309', mountainNear: '#78350f', groundTop: '#c2410c', groundBody: '#7c2d12', weather: 'clear', theme: 'uluru' },
    { id: 'atacama', name: 'Atacama Desert', subtitle: 'Northern Chile', desc: 'Driest non-polar desert with salt basins and Andean volcano cones.', gravity: 960, traction: 0.84, roughness: 1.15, skyTop: '#1e3a8a', skyBottom: '#fde68a', mountainFar: '#92400e', mountainNear: '#78350f', groundTop: '#d6d3d1', groundBody: '#78716c', weather: 'clear', theme: 'atacama' },
    { id: 'thar_desert', name: 'Thar Desert', subtitle: 'Jaisalmer, India', desc: 'Golden sand dunes, camel caravans, and historic Jaisalmer fort.', gravity: 965, traction: 0.84, roughness: 1.12, skyTop: '#b5441c', skyBottom: '#f7b267', mountainFar: '#c87d4b', mountainNear: '#9e582e', groundTop: '#e6b86a', groundBody: '#b8823c', weather: 'clear', theme: 'thar_desert' },

    { id: 'giza', name: 'Pyramids of Giza', subtitle: 'Giza Plateau, Egypt', desc: 'Ancient desert pyramids and the Great Sphinx rising from golden sands.', gravity: 970, traction: 0.86, roughness: 1.08, skyTop: '#b45309', skyBottom: '#fef08a', mountainFar: '#d97706', mountainNear: '#92400e', groundTop: '#eab308', groundBody: '#a16207', weather: 'clear', theme: 'giza' },
    { id: 'machu_picchu', name: 'Machu Picchu', subtitle: 'Andes Mountains, Peru', desc: 'Ancient Inca stone citadel perched high on steep misty Andes ridges.', gravity: 975, traction: 0.90, roughness: 1.20, skyTop: '#1e3a8a', skyBottom: '#a7f3d0', mountainFar: '#166534', mountainNear: '#14532d', groundTop: '#4d7c0f', groundBody: '#3f3f46', weather: 'mist', theme: 'machu_picchu' },
    { id: 'great_wall', name: 'Great Wall of China', subtitle: 'Mutianyu / Jinshanling, China', desc: 'Steep, winding stone wall and watchtowers stretching across mountain crests.', gravity: 985, traction: 0.94, roughness: 1.22, skyTop: '#1d4ed8', skyBottom: '#bfdbfe', mountainFar: '#166534', mountainNear: '#14532d', groundTop: '#78716c', groundBody: '#44403c', weather: 'clear', theme: 'great_wall' },
    { id: 'petra', name: 'Petra (Al-Khazneh)', subtitle: "Ma'an, Jordan", desc: 'Ancient Nabataean city carved directly into rose-red sandstone cliffs.', gravity: 980, traction: 0.88, roughness: 1.15, skyTop: '#881337', skyBottom: '#fda4af', mountainFar: '#9f1239', mountainNear: '#881337', groundTop: '#e11d48', groundBody: '#881337', weather: 'clear', theme: 'petra' },
    { id: 'angkor_wat', name: 'Angkor Wat', subtitle: 'Siem Reap, Cambodia', desc: 'Massive jungle-covered Khmer temple complex reflected in ancient moats.', gravity: 990, traction: 0.91, roughness: 1.12, skyTop: '#065f46', skyBottom: '#fde68a', mountainFar: '#047857', mountainNear: '#064e3b', groundTop: '#65a30d', groundBody: '#3f3f46', weather: 'clear', theme: 'angkor_wat' },
    { id: 'colosseum', name: 'Colosseum', subtitle: 'Rome, Italy', desc: 'Iconic ancient Roman amphitheater and historic cobblestone streets.', gravity: 990, traction: 0.96, roughness: 1.05, skyTop: '#1d4ed8', skyBottom: '#fde68a', mountainFar: '#78716c', mountainNear: '#57534e', groundTop: '#78716c', groundBody: '#44403c', weather: 'clear', theme: 'colosseum' },
    { id: 'taj_mahal', name: 'Taj Mahal', subtitle: 'Agra, India', desc: 'White marble monument with four minarets along the Yamuna River.', gravity: 985, traction: 0.95, roughness: 1.04, skyTop: '#be185d', skyBottom: '#fbcfe8', mountainFar: '#64748b', mountainNear: '#475569', groundTop: '#16a34a', groundBody: '#57534e', weather: 'clear', theme: 'taj_mahal' },
    { id: 'chichen_itza', name: 'Chichén Itzá', subtitle: 'Yucatán, Mexico', desc: 'Ancient Mayan step-pyramid surrounded by lush tropical jungle.', gravity: 990, traction: 0.90, roughness: 1.12, skyTop: '#047857', skyBottom: '#a7f3d0', mountainFar: '#15803d', mountainNear: '#14532d', groundTop: '#4d7c0f', groundBody: '#3f3f46', weather: 'clear', theme: 'chichen_itza' },
    { id: 'acropolis', name: 'Acropolis of Athens', subtitle: 'Athens, Greece', desc: 'Ancient marble Parthenon temples perched on a rocky hill above Athens.', gravity: 985, traction: 0.93, roughness: 1.14, skyTop: '#0369a1', skyBottom: '#bae6fd', mountainFar: '#64748b', mountainNear: '#475569', groundTop: '#a8a29e', groundBody: '#57534e', weather: 'clear', theme: 'acropolis' },
    { id: 'stonehenge', name: 'Stonehenge', subtitle: 'Wiltshire, England', desc: 'Prehistoric megalithic stone circle on rolling green Salisbury hills.', gravity: 990, traction: 0.94, roughness: 1.08, skyTop: '#334155', skyBottom: '#cbd5e1', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#16a34a', groundBody: '#3f3f46', weather: 'mist', theme: 'stonehenge' },

    { id: 'bora_bora', name: 'Bora Bora', subtitle: 'French Polynesia', desc: 'Turquoise lagoons, overwater bungalows, and jagged Mount Otemanu.', gravity: 970, traction: 0.92, roughness: 1.06, skyTop: '#0284c7', skyBottom: '#a5f3fc', mountainFar: '#0f766e', mountainNear: '#115e59', groundTop: '#fde047', groundBody: '#0284c7', weather: 'clear', theme: 'bora_bora' },
    { id: 'santorini', name: 'Santorini (Oia)', subtitle: 'Cyclades, Greece', desc: 'Whitewashed cliffside villages with blue domes overlooking the Aegean Sea.', gravity: 980, traction: 0.94, roughness: 1.14, skyTop: '#0369a1', skyBottom: '#e0f2fe', mountainFar: '#0284c7', mountainNear: '#0369a1', groundTop: '#f8fafc', groundBody: '#64748b', weather: 'clear', theme: 'santorini' },
    { id: 'amalfi', name: 'Amalfi Coast', subtitle: 'Positano, Italy', desc: 'Dramatic coastal cliffs, colorful hillside villages, and winding seaside roads.', gravity: 985, traction: 0.92, roughness: 1.18, skyTop: '#0284c7', skyBottom: '#bae6fd', mountainFar: '#0f766e', mountainNear: '#1e293b', groundTop: '#64748b', groundBody: '#334155', weather: 'clear', theme: 'amalfi' },
    { id: 'maldives', name: 'Maldives', subtitle: 'Vaadhoo / Baa Atoll', desc: 'Crystal-clear coral islands, palm trees, and wooden ocean boardwalks.', gravity: 970, traction: 0.91, roughness: 1.02, skyTop: '#0284c7', skyBottom: '#67e8f9', mountainFar: '#0891b2', mountainNear: '#0e7490', groundTop: '#fef08a', groundBody: '#06b6d4', weather: 'clear', theme: 'maldives' },
    { id: 'halong_bay', name: 'Ha Long Bay', subtitle: 'Quảng Ninh, Vietnam', desc: 'Emerald waters dotted with thousands of towering limestone karst islands.', gravity: 980, traction: 0.90, roughness: 1.10, skyTop: '#0f766e', skyBottom: '#99f6e4', mountainFar: '#115e59', mountainNear: '#134e4a', groundTop: '#0d9488', groundBody: '#1e293b', weather: 'mist', theme: 'halong_bay' },
    { id: 'bali', name: 'Bali', subtitle: 'Nusa Penida & Ubud, Indonesia', desc: 'Steep coastal cliffs, stepped rice terraces, and tropical jungles.', gravity: 985, traction: 0.90, roughness: 1.16, skyTop: '#0369a1', skyBottom: '#a7f3d0', mountainFar: '#15803d', mountainNear: '#14532d', groundTop: '#65a30d', groundBody: '#3f3f46', weather: 'clear', theme: 'bali' },
    { id: 'great_ocean_road', name: 'Great Ocean Road', subtitle: 'Twelve Apostles, Australia', desc: 'Famous coastal highway past giant limestone sea stacks in the surf.', gravity: 990, traction: 0.93, roughness: 1.14, skyTop: '#1d4ed8', skyBottom: '#93c5fd', mountainFar: '#0369a1', mountainNear: '#1e3a8a', groundTop: '#475569', groundBody: '#78350f', weather: 'clear', theme: 'great_ocean_road' },
    { id: 'iceland', name: 'Reynisfjara & Blue Lagoon', subtitle: 'Iceland', desc: 'Black volcanic sand beaches, basalt columns, and steaming geothermal pools.', gravity: 965, traction: 0.80, roughness: 1.18, skyTop: '#1e293b', skyBottom: '#7dd3fc', mountainFar: '#334155', mountainNear: '#0f172a', groundTop: '#18181b', groundBody: '#09090b', weather: 'clear', theme: 'iceland' },
    { id: 'faroe_islands', name: 'Faroe Islands', subtitle: 'Múlafossur Waterfall, Denmark', desc: 'Grass-roofed villages on steep ocean cliffs with waterfalls dropping to the sea.', gravity: 975, traction: 0.86, roughness: 1.20, skyTop: '#1e293b', skyBottom: '#94a3b8', mountainFar: '#334155', mountainNear: '#1e293b', groundTop: '#15803d', groundBody: '#27272a', weather: 'mist', theme: 'faroe_islands' },
    { id: 'palawan', name: 'Palawan (El Nido)', subtitle: 'Philippines', desc: 'Hidden turquoise lagoons and razor-sharp limestone karst cliffs.', gravity: 980, traction: 0.90, roughness: 1.16, skyTop: '#0284c7', skyBottom: '#a5f3fc', mountainFar: '#0f766e', mountainNear: '#115e59', groundTop: '#eab308', groundBody: '#0d9488', weather: 'clear', theme: 'palawan' },

    { id: 'amazon', name: 'Amazon Rainforest', subtitle: 'Brazil & Peru', desc: 'Dense emerald jungle trails, muddy banks, and winding Amazon rivers.', gravity: 995, traction: 0.82, roughness: 1.18, skyTop: '#064e3b', skyBottom: '#6ee7b7', mountainFar: '#047857', mountainNear: '#065f46', groundTop: '#4d7c0f', groundBody: '#451a03', weather: 'mist', theme: 'amazon' },
    { id: 'zhangjiajie', name: 'Zhangjiajie Forest Park', subtitle: 'Hunan, China', desc: 'Towering vertical sandstone pillars rising through clouds like Avatar.', gravity: 950, traction: 0.88, roughness: 1.24, skyTop: '#1e3a8a', skyBottom: '#cbd5e1', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#15803d', groundBody: '#44403c', weather: 'mist', theme: 'zhangjiajie' },
    { id: 'serengeti', name: 'Serengeti & Maasai Mara', subtitle: 'Tanzania & Kenya', desc: 'Vast golden African savannas with acacia trees and wild elephant silhouettes.', gravity: 980, traction: 0.88, roughness: 1.12, skyTop: '#9a3412', skyBottom: '#fde047', mountainFar: '#b45309', mountainNear: '#78350f', groundTop: '#ca8a04', groundBody: '#713f12', weather: 'clear', theme: 'serengeti' },
    { id: 'victoria_falls', name: 'Victoria Falls', subtitle: 'Zambia & Zimbabwe', desc: "World's largest curtain of falling water with mist and gorge bridges.", gravity: 985, traction: 0.84, roughness: 1.20, skyTop: '#0369a1', skyBottom: '#bae6fd', mountainFar: '#15803d', mountainNear: '#14532d', groundTop: '#334155', groundBody: '#1e293b', weather: 'mist', theme: 'victoria_falls' },
    { id: 'plitvice', name: 'Plitvice Lakes', subtitle: 'Croatia', desc: 'Cascading turquoise waterfall lakes and wooden forest plank trails.', gravity: 985, traction: 0.90, roughness: 1.14, skyTop: '#0284c7', skyBottom: '#99f6e4', mountainFar: '#15803d', mountainNear: '#166534', groundTop: '#92400e', groundBody: '#0d9488', weather: 'clear', theme: 'plitvice' },
    { id: 'yosemite', name: 'Yosemite National Park', subtitle: 'California, USA', desc: 'Giant granite cliffs of El Capitan & Half Dome with towering sequoias.', gravity: 985, traction: 0.92, roughness: 1.18, skyTop: '#1d4ed8', skyBottom: '#bfdbfe', mountainFar: '#64748b', mountainNear: '#475569', groundTop: '#4d7c0f', groundBody: '#44403c', weather: 'clear', theme: 'yosemite' },
    { id: 'milford_sound', name: 'Fiordland (Milford Sound)', subtitle: 'New Zealand', desc: 'Sheer Mitre Peak cliffs, plunging waterfalls, and dark mountain fjords.', gravity: 980, traction: 0.86, roughness: 1.22, skyTop: '#1e293b', skyBottom: '#7dd3fc', mountainFar: '#334155', mountainNear: '#0f172a', groundTop: '#15803d', groundBody: '#1e293b', weather: 'mist', theme: 'milford_sound' },
    { id: 'yellowstone', name: 'Yellowstone National Park', subtitle: 'Wyoming, USA', desc: 'Erupting geysers, colorful Grand Prismatic hot springs, and rugged canyons.', gravity: 980, traction: 0.89, roughness: 1.16, skyTop: '#1d4ed8', skyBottom: '#fde68a', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#ca8a04', groundBody: '#44403c', weather: 'clear', theme: 'yellowstone' },
    { id: 'tokyo', name: 'Tokyo', subtitle: 'Shibuya & Tokyo Tower, Japan', desc: 'Neon-lit futuristic city expressways with Tokyo Tower & Mt. Fuji skyline.', gravity: 1000, traction: 0.96, roughness: 1.12, skyTop: '#1e1b4b', skyBottom: '#7c3aed', mountainFar: '#312e81', mountainNear: '#1e1b4b', groundTop: '#334155', groundBody: '#0f172a', weather: 'clear', theme: 'tokyo' },
    { id: 'nyc', name: 'New York City', subtitle: 'Times Square & Brooklyn Bridge, USA', desc: 'Iconic skyscrapers, Statue of Liberty, and Brooklyn Bridge suspension cables.', gravity: 1000, traction: 0.96, roughness: 1.16, skyTop: '#0f172a', skyBottom: '#38bdf8', mountainFar: '#1e293b', mountainNear: '#0f172a', groundTop: '#334155', groundBody: '#18181b', weather: 'clear', theme: 'nyc' },

    { id: 'mount_rainier', name: 'Mount Rainier', subtitle: 'Washington, USA', desc: 'Glacier-covered stratovolcano surrounded by wildflower meadows.', gravity: 980, traction: 0.92, roughness: 1.14, skyTop: '#1d4ed8', skyBottom: '#bae6fd', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#16a34a', groundBody: '#44403c', weather: 'clear', theme: 'mount_rainier' },
    { id: 'arenal', name: 'Arenal Volcano', subtitle: 'La Fortuna, Costa Rica', desc: 'Conical active volcano surrounded by lush cloud forests and lava fields.', gravity: 985, traction: 0.89, roughness: 1.18, skyTop: '#065f46', skyBottom: '#fde68a', mountainFar: '#14532d', mountainNear: '#1c1917', groundTop: '#4d7c0f', groundBody: '#27272a', weather: 'mist', theme: 'arenal' },
    { id: 'mount_etna', name: 'Mount Etna', subtitle: 'Sicily, Italy', desc: "Europe's tallest active volcano with black volcanic ash trails and craters.", gravity: 980, traction: 0.84, roughness: 1.20, skyTop: '#1e293b', skyBottom: '#fb923c', mountainFar: '#3f3f46', mountainNear: '#18181b', groundTop: '#27272a', groundBody: '#09090b', weather: 'clear', theme: 'mount_etna' },
    { id: 'caucasus', name: 'Caucasus Mountains', subtitle: 'Kazbegi / Stepantsminda, Georgia', desc: 'Dramatic jagged peaks with historic Gergeti hilltop church.', gravity: 975, traction: 0.90, roughness: 1.18, skyTop: '#1e3a8a', skyBottom: '#93c5fd', mountainFar: '#475569', mountainNear: '#1e293b', groundTop: '#15803d', groundBody: '#57534e', weather: 'clear', theme: 'caucasus' },
    { id: 'blue_mountains', name: 'Blue Mountains', subtitle: 'Three Sisters, Australia', desc: 'Eucalyptus-covered sandstone cliffs and misty blue valleys.', gravity: 985, traction: 0.92, roughness: 1.15, skyTop: '#0369a1', skyBottom: '#bae6fd', mountainFar: '#1e40af', mountainNear: '#1e3a8a', groundTop: '#b45309', groundBody: '#44403c', weather: 'mist', theme: 'blue_mountains' },
    { id: 'bryce_canyon', name: 'Bryce Canyon', subtitle: 'Utah, USA', desc: 'Natural amphitheaters packed with towering crimson hoodoo rock spires.', gravity: 980, traction: 0.89, roughness: 1.16, skyTop: '#9a3412', skyBottom: '#fed7aa', mountainFar: '#c2410c', mountainNear: '#9a3412', groundTop: '#ea580c', groundBody: '#7c2d12', weather: 'clear', theme: 'bryce_canyon' },
    { id: 'joshua_tree', name: 'Joshua Tree', subtitle: 'California, USA', desc: 'Twisted Mojave desert trees and giant rounded granite boulder piles.', gravity: 975, traction: 0.88, roughness: 1.12, skyTop: '#7c2d12', skyBottom: '#fde047', mountainFar: '#a16207', mountainNear: '#713f12', groundTop: '#d97706', groundBody: '#78350f', weather: 'clear', theme: 'joshua_tree' },
    { id: 'white_sands', name: 'White Sands', subtitle: 'New Mexico, USA', desc: 'Rolling dunes made of brilliant white gypsum crystal sand.', gravity: 965, traction: 0.82, roughness: 1.08, skyTop: '#0284c7', skyBottom: '#e0f2fe', mountainFar: '#94a3b8', mountainNear: '#64748b', groundTop: '#f8fafc', groundBody: '#cbd5e1', weather: 'clear', theme: 'white_sands' },
    { id: 'lencois', name: 'Lençóis Maranhenses', subtitle: 'Maranhão, Brazil', desc: 'Vast white sand dunes filled with crystal-blue rainwater lagoons.', gravity: 965, traction: 0.83, roughness: 1.10, skyTop: '#0284c7', skyBottom: '#bae6fd', mountainFar: '#cbd5e1', mountainNear: '#94a3b8', groundTop: '#f1f5f9', groundBody: '#0ea5e9', weather: 'clear', theme: 'lencois' },
    { id: 'tsingy', name: 'Tsingy de Bemaraha', subtitle: 'Stone Forest, Madagascar', desc: 'Razor-sharp limestone pinnacles and dramatic suspension bridges.', gravity: 985, traction: 0.87, roughness: 1.24, skyTop: '#0f766e', skyBottom: '#a7f3d0', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#64748b', groundBody: '#334155', weather: 'clear', theme: 'tsingy' },
    { id: 'cliffs_of_moher', name: 'Cliffs of Moher', subtitle: 'County Clare, Ireland', desc: 'Towering sheer sea cliffs crashing into the wild Atlantic Ocean.', gravity: 985, traction: 0.90, roughness: 1.18, skyTop: '#1e293b', skyBottom: '#94a3b8', mountainFar: '#334155', mountainNear: '#1e293b', groundTop: '#15803d', groundBody: '#27272a', weather: 'mist', theme: 'cliffs_of_moher' },
    { id: 'socotra', name: 'Socotra Island', subtitle: 'Yemen', desc: "Alien-like landscapes filled with umbrella-shaped Dragon's Blood trees.", gravity: 970, traction: 0.87, roughness: 1.14, skyTop: '#0369a1', skyBottom: '#fde68a', mountainFar: '#92400e', mountainNear: '#78350f', groundTop: '#d97706', groundBody: '#78350f', weather: 'clear', theme: 'socotra' },
    { id: 'komodo', name: 'Komodo (Padar Island)', subtitle: 'Indonesia', desc: 'Three-colored sand beaches and steep volcanic island ridges.', gravity: 980, traction: 0.90, roughness: 1.18, skyTop: '#0284c7', skyBottom: '#a5f3fc', mountainFar: '#4d7c0f', mountainNear: '#365314', groundTop: '#ca8a04', groundBody: '#3f3f46', weather: 'clear', theme: 'komodo' },
    { id: 'whitsundays', name: 'Whitsunday Islands', subtitle: 'Whitehaven Beach, Australia', desc: 'Swirling pure white silica sandbars and turquoise coral waters.', gravity: 970, traction: 0.88, roughness: 1.04, skyTop: '#0284c7', skyBottom: '#67e8f9', mountainFar: '#0f766e', mountainNear: '#115e59', groundTop: '#f8fafc', groundBody: '#06b6d4', weather: 'clear', theme: 'whitsundays' },
    { id: 'giants_causeway', name: "Giant's Causeway", subtitle: 'Northern Ireland, UK', desc: 'Interlocking hexagonal basalt columns stepping down into the sea.', gravity: 985, traction: 0.88, roughness: 1.20, skyTop: '#1e293b', skyBottom: '#7dd3fc', mountainFar: '#334155', mountainNear: '#1e293b', groundTop: '#3f3f46', groundBody: '#18181b', weather: 'mist', theme: 'giants_causeway' },
    { id: 'venice', name: 'Venice', subtitle: 'Grand Canal & Rialto Bridge, Italy', desc: 'Historic waterways, arched Rialto stone bridges, and Campanile tower.', gravity: 990, traction: 0.95, roughness: 1.08, skyTop: '#1d4ed8', skyBottom: '#fde68a', mountainFar: '#b45309', mountainNear: '#78350f', groundTop: '#94a3b8', groundBody: '#0284c7', weather: 'clear', theme: 'venice' },
    { id: 'mont_saint_michel', name: 'Mont-Saint-Michel', subtitle: 'Normandy, France', desc: 'Medieval stone abbey perched high on a rocky tidal island.', gravity: 985, traction: 0.92, roughness: 1.14, skyTop: '#1e3a8a', skyBottom: '#bfdbfe', mountainFar: '#475569', mountainNear: '#334155', groundTop: '#a8a29e', groundBody: '#44403c', weather: 'clear', theme: 'mont_saint_michel' },
    { id: 'neuschwanstein', name: 'Neuschwanstein Castle', subtitle: 'Bavaria, Germany', desc: 'Fairytale hilltop castle surrounded by dense Bavarian alpine forests.', gravity: 985, traction: 0.93, roughness: 1.16, skyTop: '#1d4ed8', skyBottom: '#bfdbfe', mountainFar: '#334155', mountainNear: '#14532d', groundTop: '#15803d', groundBody: '#3f3f46', weather: 'clear', theme: 'neuschwanstein' },
    { id: 'sigiriya', name: 'Sigiriya (Lion Rock)', subtitle: 'Matale, Sri Lanka', desc: 'Massive vertical rock fortress rising straight out of emerald jungle.', gravity: 985, traction: 0.90, roughness: 1.18, skyTop: '#065f46', skyBottom: '#fde68a', mountainFar: '#15803d', mountainNear: '#14532d', groundTop: '#4d7c0f', groundBody: '#44403c', weather: 'clear', theme: 'sigiriya' },
    { id: 'hong_kong', name: 'Hong Kong', subtitle: 'Victoria Peak & Harbour, China', desc: 'Steep funicular mountain climbs overlooking a neon skyscraper skyline.', gravity: 1000, traction: 0.96, roughness: 1.16, skyTop: '#0f172a', skyBottom: '#6366f1', mountainFar: '#1e1b4b', mountainNear: '#0f172a', groundTop: '#334155', groundBody: '#090d16', weather: 'clear', theme: 'hong_kong' }
  ];

  const DULL_COLORS = new Set(['#475569', '#334155', '#1e293b', '#0f172a', '#64748b', '#94a3b8', '#3f3f46', '#18181b', '#09090b', '#27272a', '#78716c', '#57534e']);
  const VIBRANT_SETS = [
    { skyTop: '#0284c7', skyBottom: '#7dd3fc', mountainFar: '#4f46e5', mountainNear: '#0d9488' },
    { skyTop: '#7c3aed', skyBottom: '#f9a8d4', mountainFar: '#db2777', mountainNear: '#4338ca' },
    { skyTop: '#0369a1', skyBottom: '#67e8f9', mountainFar: '#0891b2', mountainNear: '#059669' },
    { skyTop: '#c2410c', skyBottom: '#fde047', mountainFar: '#ea580c', mountainNear: '#b45309' },
    { skyTop: '#2563eb', skyBottom: '#93c5fd', mountainFar: '#3b82f6', mountainNear: '#10b981' }
  ];

  HCR.STAGES = RAW_STAGES.map((s, idx) => {
    const pal = VIBRANT_SETS[idx % VIBRANT_SETS.length];
    const enriched = {
      ...s,
      skyTop: DULL_COLORS.has(s.skyTop) ? pal.skyTop : s.skyTop,
      skyBottom: DULL_COLORS.has(s.skyBottom) ? pal.skyBottom : s.skyBottom,
      mountainFar: DULL_COLORS.has(s.mountainFar) ? pal.mountainFar : s.mountainFar,
      mountainNear: DULL_COLORS.has(s.mountainNear) ? pal.mountainNear : s.mountainNear
    };
    if (idx === 0) return { ...enriched, rank: 1, cost: 0 };
    const t = (idx - 1) / (RAW_STAGES.length - 2);
    const fullCost = Math.round((500000 + Math.pow(t, 2.2) * 49500000) / 10000) * 10000;
    return { ...enriched, rank: idx + 1, cost: Math.round(fullCost / 2) };
  });

  HCR.UPGRADES = [
    { id: 'engine', name: 'Engine', icon: '⚙️', desc: 'Boosts top speed, horsepower, and hill-climbing punch.', maxLevel: 10, baseCost: 5000 },
    { id: 'suspension', name: 'Suspension', icon: '🔩', desc: 'Absorbs hard landings and keeps chassis steady over bumps.', maxLevel: 10, baseCost: 4500 },
    { id: 'tires', name: 'Tires', icon: '🛞', desc: 'Improves grip on sand, wet tarmac, mud, and icy slopes.', maxLevel: 10, baseCost: 4800 },
    { id: 'fuel', name: 'Fuel & 4WD', icon: '⛽', desc: 'Larger fuel tank and better mileage for longer runs.', maxLevel: 10, baseCost: 4200 }
  ];

  HCR.getUpgradeCost = function (upgradeDef, currentLevel) {
    if (currentLevel >= upgradeDef.maxLevel) return null;
    return Math.round(upgradeDef.baseCost * Math.pow(1.65, currentLevel - 1) / 100) * 100;
  };

  function defaultSave() {
    const upgrades = {};
    for (const v of HCR.VEHICLES) {
      upgrades[v.id] = { engine: 1, suspension: 1, tires: 1, fuel: 1 };
    }
    const bestDistances = {};
    for (const s of HCR.STAGES) {
      bestDistances[s.id] = 0;
    }
    return {
      coins: 2500,
      unlockedVehicles: ['bmx_bike'],
      unlockedStages: ['swiss_alps'],
      selectedVehicle: 'bmx_bike',
      selectedStage: 'swiss_alps',
      upgrades,
      bestDistances,
      muted: false
    };
  }

  HCR.loadSave = function () {
    const fallback = defaultSave();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const validIds = new Set(HCR.VEHICLES.map((v) => v.id));
      const unlockedVehicles = (parsed.unlockedVehicles || []).filter((id) => validIds.has(id));
      if (!unlockedVehicles.includes('bmx_bike')) unlockedVehicles.unshift('bmx_bike');
      const selectedVehicle = validIds.has(parsed.selectedVehicle) ? parsed.selectedVehicle : 'bmx_bike';

      const validStageIds = new Set(HCR.STAGES.map((s) => s.id));
      const unlockedStages = (parsed.unlockedStages || []).filter((id) => validStageIds.has(id));
      if (!unlockedStages.includes('swiss_alps')) unlockedStages.unshift('swiss_alps');
      const selectedStage = validStageIds.has(parsed.selectedStage) ? parsed.selectedStage : 'swiss_alps';

      return {
        ...fallback,
        ...parsed,
        unlockedVehicles,
        selectedVehicle,
        unlockedStages,
        selectedStage,
        upgrades: { ...fallback.upgrades, ...(parsed.upgrades || {}) },
        bestDistances: { ...fallback.bestDistances, ...(parsed.bestDistances || {}) }
      };
    } catch {
      return fallback;
    }
  };

  HCR.writeSave = function (save) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota errors
    }
  };
})(window.HCR);
