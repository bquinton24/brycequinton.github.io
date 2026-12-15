/**
 * Project data. Every number and claim here comes from the original site pages or the
 * technical reports in /public/assets/pdf. Add a project by appending an object to `projects`;
 * its page at /projects/<slug>/ is generated automatically. Sections render only if present.
 *
 * Text fields accept simple inline HTML (<strong>, <em>, <sub>, <a>).
 * Equations use LaTeX and are rendered to MathML at build time (no client JS).
 */
import type { ImageMetadata } from 'astro';

// --- Thrust Vector Control
import tvcGimbal from '../assets/images/tvc/gimbalMount.png';
import tvcCad from '../assets/images/tvc/CAD_V2.png';
import tvcPwm from '../assets/images/tvc/pwm_sim.png';
import tvcSimulink from '../assets/images/tvc/simulink.png';
import tvcThrust from '../assets/images/tvc/thrust-subsystem.png';
import tvcMotor from '../assets/images/tvc/i59-motor-data.png';
import tvcImu from '../assets/images/tvc/IMU.jpg';
// --- Level 1
import l1Takeoff from '../assets/images/thumbs/L1takeoff.jpg';
import l1Or from '../assets/images/plutoV/L1OR.png';
import l1Sim from '../assets/images/plutoV/simplot.png';
import l1Wall from '../assets/images/plutoV/wall.jpg';
// --- Level 2
import l2Or from '../assets/images/mercuryV/L2OR.jpg';
import l2Thumb from '../assets/images/thumbs/L2OR.jpg';
import l2Motor from '../assets/images/mercuryV/motor.png';
import l2FinCut from '../assets/images/mercuryV/fincut_crop.jpg';
import l2Body from '../assets/images/mercuryV/bodytubework.jpg';
import l2FinDraw from '../assets/images/mercuryV/findraw.jpg';
import l2Tools from '../assets/images/mercuryV/tools.jpg';
// --- Space Trash Deorbiter
import stdAssembly from '../assets/images/STD/fullassemblyangled.png';
import stdTorque from '../assets/images/STD/inputtorqueode.png';
import stdFea from '../assets/images/STD/lat1_axialforce.png';
import stdExpo from '../assets/images/STD/design_expo.jpg';
// --- WiSP
import wispColdflow from '../assets/images/WiSP/coldflow.png';
import wispServo from '../assets/images/WiSP/servo_redesign.jpg';
// --- Launch Latch
import llPrototype from '../assets/images/launch_latch/Picture1.jpg';
import llFillPort from '../assets/images/launch_latch/Picture3.png';
import llSchematic from '../assets/images/Backgrounds/Picture4.jpg';
import llCad from '../assets/images/launch_latch/cad-full.png';
import llArm from '../assets/images/launch_latch/arm-support-sizing.png';
import llRetract from '../assets/images/launch_latch/retraction-response.png';
import llPlume from '../assets/images/launch_latch/plume-temperature.png';
import llTip from '../assets/images/launch_latch/tipping-moment.png';
import llQd from '../assets/images/launch_latch/qd-section.png';
// --- Collins
import colTeam from '../assets/images/collins/IMG_2339.JPG';
import colSign from '../assets/images/collins/IMG_2382.JPG';
import colChuck from '../assets/images/collins/IMG_3632.jpg';
import colGearbox from '../assets/images/second_collins/Gearbox.jpg';
// --- Aerodynamics (EMA 521)
import aeroCl from '../assets/images/aero/cl-methods.png';
import aeroCd from '../assets/images/aero/cd-methods.png';
import aeroMach from '../assets/images/aero/mach-correction.png';
import aeroXflrMach from '../assets/images/aero/xflr-mach.png';
import aeroCamber from '../assets/images/aero/camber-location.png';
import aeroGamma from '../assets/images/aero/elliptic-circulation.png';
import aeroN from '../assets/images/aero/general-solution-n.png';
import aeroTaper from '../assets/images/aero/taper-delta.png';
import aeroAr from '../assets/images/aero/aspect-ratio.png';

export const categories = [
  'Controls & GNC',
  'Rocketry',
  'Spacecraft',
  'Mechanical Design',
  'Simulation & Software',
  'Research & Engineering',
] as const;
export type Category = (typeof categories)[number];

export type Status = 'Complete' | 'In development' | 'Certified' | 'Team project';

export interface Figure {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** Plots/CAD with white backgrounds get a framed light treatment. */
  light?: boolean;
  wide?: boolean;
}
export interface Section { heading: string; body: string[]; figures?: Figure[]; list?: string[] }
export interface Equation { label: string; tex: string; note?: string }
export interface Doc { label: string; href: string; note?: string }

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  categories: Category[];
  status: Status;
  statusNote?: string;
  period?: string;
  role: string;
  cover: Figure;
  featured?: boolean;
  tags: string[];
  facts?: { label: string; value: string }[];
  overview: string[];
  problem?: string[];
  objectives?: string[];
  approach?: Section[];
  hardware?: string[];
  software?: string[];
  equations?: Equation[];
  /** Optional interactive diagram rendered on the page. */
  diagram?: 'tvc-state-machine' | 'tvc-control-loop';
  results?: string[];
  lessons?: string[];
  gallery?: Figure[];
  docs?: Doc[];
  related?: string[];
}

export const projects: Project[] = [
  // ---------------------------------------------------------------- TVC
  {
    slug: 'thrust-vector-control',
    title: 'Thrust Vector Control',
    subtitle: 'A two-axis gimbaled motor mount, quaternion PID flight software in C++, and a 6-DoF Simulink model to tune it.',
    summary:
      'Personal rocketry project spanning mechanical design, servo actuation, IMU sensing, embedded C++ and 6-DoF simulation of an actively stabilized high-power rocket.',
    categories: ['Controls & GNC', 'Rocketry', 'Simulation & Software'],
    status: 'In development',
    statusNote: 'Control law validated in simulation; flight hardware integration ongoing. No TVC flight has been flown yet.',
    period: '2023 – present',
    role: 'Sole designer: mechanical, avionics, software, simulation',
    cover: { src: tvcGimbal, alt: 'CAD render of the two-axis gimbal mount inside the aft body tube', light: true },
    featured: true,
    tags: ['C++', 'MATLAB', 'Simulink', 'Quaternions', 'PID', 'Teensy 4.1', 'BNO055'],
    facts: [
      { label: 'Control rate', value: '100 Hz' },
      { label: 'Gimbal limit', value: '±8°' },
      { label: 'Filter', value: '5 Hz Butterworth' },
      { label: 'Motor', value: 'Aerotech I59WN-P' },
    ],
    overview: [
      'The thrust vector control (TVC) project set out to design, implement, and validate a two-axis gimbal system for a small high-power rocket, with the overarching goal of precise attitude stability throughout the ascent phase of flight.',
      'The vehicle reuses the airframe proven on my Level 2 certification flight. Its aft section is swapped for a new one that houses the gimbal mount and mates to the existing aft body-tube coupler on the avionics bay.',
    ],
    problem: [
      'A passively stable rocket relies on fins and a positive static margin. Actively steering the thrust vector instead requires closing a fast attitude loop on a vehicle whose <strong>mass, inertia and thrust all change during the burn</strong>, using noisy MEMS sensor data and hobby-grade actuators with backlash and limited bandwidth.',
    ],
    objectives: [
      'Maintain structural integrity under dynamic loads while minimizing added mass.',
      'Ensure mechanical compatibility with the existing Level 2 airframe and avionics bay.',
      'Achieve responsive actuation within a ±8° deflection envelope.',
      'Validate the complete control algorithm in simulation before any hardware test.',
    ],
    approach: [
      {
        heading: 'Gimbal mechanism',
        body: [
          'The 2-axis gimbal mount integrates directly with the aft body-tube coupler of the avionics bay, aligning the motor nozzle with the rocket’s center of mass while accommodating the required control torques. It houses two orthogonal axes of rotation, inner (pitch) and outer (yaw), each driven by a standard hobby servo.',
          'Finite-element considerations guided material selection and mounting geometry to resist bending moments at peak thrust, while precision-machined bearing seats and linkage interfaces limit friction and backlash. A maximum gimbal angle of 8° is imposed both mechanically and as a software safety limit; the neutral 1500 μs servo PWM corresponds to 0°, with a mapping of ±10° per 1000 μs span.',
        ],
        figures: [{ src: tvcCad, alt: 'CAD model of the gimbal mount and aft section', caption: 'Gimbal mount and aft section CAD (V2).', light: true }],
      },
      {
        heading: 'Flight software: a 100 Hz state machine',
        body: [
          'Flight software is written in C++ as a state machine: <strong>Initial → Ascent → Cruise → Drogue → Main → Ground</strong>. The state machine is armed on the rail so the gimbal does not waste power fighting a non-vertical launch rail; it transitions to Ascent when linear-acceleration magnitude exceeds 2 m/s².',
          'In Ascent, sensor data (body-frame accelerations, linear accelerations and angular rates) is smoothed with digital Butterworth filters (5 Hz cutoff, 100 Hz sample rate). Accelerations are rotated into the inertial frame with the orientation quaternion, velocity is estimated by Euler integration, and drag and thrust are computed. Mass loss is integrated from thrust and a constant exhaust velocity, which updates the transverse moment of inertia so the controller sees the vehicle’s changing dynamics.',
          'When computed thrust drops below 5 lb the gimbal returns to the unit quaternion [1, 0, 0, 0] and the vehicle enters Cruise. Apogee is detected after nine consecutive decreasing altimeter readings, firing the drogue; the main fires below 200 ft.',
        ],
      },
      {
        heading: 'Quaternion PID with a physical gain coefficient',
        body: [
          'Attitude control uses a quaternion-based PID scheme. Each term is scaled by a physical coefficient <em>K = I / (T·r)</em>, so authority automatically rises as thrust or moment arm fall and drops when the vehicle is easier to rotate. The integral term corrects for motor installation misalignment; the derivative term reduces command when the rocket is already rotating toward the target.',
          'The resulting desired gimbal quaternion is converted to inner and outer servo PWM commands by <code>computeServoPwms()</code>, with outputs clamped to the mechanically safe ±8° range.',
        ],
      },
      {
        heading: '6-DoF validation in Simulink',
        body: [
          'Before hardware testing, the entire control algorithm was validated in MATLAB Simulink using the Aerospace Blockset 6-DoF quaternion block. The model comprises three subsystems: rigid-body dynamics, a noise generator, and the flight computer, which emulates real sensor noise, thrust profiles from Aerotech I59WN-P motor data, and servo response.',
          'The flight-software filters run inside the loop through a MEX interface (<code>main_MATLAB.cpp</code>, <code>ButterworthFilter.h</code>). Iterative tuning of filter parameters and PID gains produced stable attitude tracking and rapid disturbance rejection, including runs with exaggerated sensor noise and flight disturbances.',
        ],
        figures: [
          { src: tvcSimulink, alt: 'Simulink block diagram of the full flight simulation', caption: 'Full flight simulation model in Simulink: rigid-body dynamics, noise generation and the flight computer.', light: true, wide: true },
          { src: tvcThrust, alt: 'Simulink subsystem resolving motor thrust through the gimbal quaternion', caption: 'Thrust subsystem: motor thrust is rotated from the gimbal frame into the body frame by the gimbal quaternion.', light: true },
        ],
      },
    ],
    diagram: 'tvc-state-machine',
    hardware: [
      'Teensy 4.1 flight computer for real-time processing',
      'BNO055 9-axis IMU (acceleration, quaternion orientation, angular rate)',
      'Barometric altimeter for apogee detection and deployment altitude',
      'Two hobby servos driving inner (pitch) and outer (yaw) gimbal axes',
      'Micro SD logging, onboard batteries, Apple AirTag for recovery',
      'Aerotech I59WN-P: 59 N average thrust, 7.99 s burn',
    ],
    software: [
      'C++ flight software (state machine, filters, quaternion math, PID)',
      'MATLAB Simulink + Aerospace Blockset 6-DoF quaternion model',
      'MEX interface to run flight code inside the simulation',
      'SolidWorks for the gimbal mount and aft section',
    ],
    equations: [
      { label: 'Body-to-inertial acceleration', tex: '\\mathbf{a}_i = q \\otimes \\mathbf{a}_b \\otimes q^{*}' },
      { label: 'Velocity estimate (Euler integration)', tex: '\\mathbf{v}_{k+1} = \\mathbf{v}_k + \\mathbf{a}_k\\,\\Delta t' },
      { label: 'Drag', tex: 'D = \\tfrac{1}{2}\\,\\rho\\, v^{2} C_d A' },
      { label: 'Mass flow from thrust', tex: '\\Delta m = \\dfrac{T}{v_e}\\,\\Delta t' },
      { label: 'Physical gain coefficient', tex: 'K = \\dfrac{I}{T\\, r}', note: 'Scales the P, I and D weights (K·K<sub>p</sub>, K·K<sub>i</sub>, K·K<sub>d</sub>).' },
      { label: 'Attitude error', tex: 'q_{\\text{err}} = q_{\\text{des}}^{*} \\otimes q' },
      { label: 'Quaternion kinematics', tex: '\\dot{q} = \\tfrac{1}{2}\\, q \\otimes \\boldsymbol{\\omega}' },
      { label: 'Euler’s rotational equation (6-DoF block)', tex: 'I_B\\dot{\\boldsymbol\\omega}_B + \\boldsymbol\\omega_B \\times I_B\\boldsymbol\\omega_B = \\mathbf{M}_{\\text{ext},B}' },
    ],
    results: [
      'Iterative tuning in the closed-loop 6-DoF simulation produced stable attitude tracking and rapid disturbance rejection, including runs with exaggerated sensor noise and flight disturbances.',
      'Avionics, sensing and the state machine were flown passively on the Level 2 certification flight, logging simulated TVC outputs and sequencing dual deployment.',
    ],
    gallery: [
      { src: tvcPwm, alt: 'Plot of servo PWM output in microseconds versus time from simulation', caption: 'Simulated servo PWM output (μs) vs. time with exaggerated sensor noise and flight disturbances.', light: true, wide: true },
      { src: tvcMotor, alt: 'Aerotech I59WN-P motor specification sheet and thrust curve', caption: 'Selected motor: Aerotech I59WN-P (long 7.99 s burn) for extended control authority. Manufacturer data.', light: true },
      { src: tvcImu, alt: 'BNO055 IMU breakout board', caption: 'BNO055 absolute-orientation IMU used for attitude sensing (vendor image).', light: true },
    ],
    docs: [{ label: 'Thrust Vector Control: technical report', href: '/assets/pdf/TVC_Report.pdf', note: 'Working draft, PDF' }],
    related: ['level-2-certification', 'level-1-certification'],
  },

  // ---------------------------------------------------------------- Level 2
  {
    slug: 'level-2-certification',
    title: 'High-Power Rocketry: Level 2',
    subtitle: 'Tripoli Level 2 certification vehicle with custom fiberglass fins, dual-deploy recovery and a Teensy-based avionics bay.',
    summary:
      'Designed, built and flew a J-class high-power rocket with dual-deploy recovery and custom avionics to earn Tripoli Level 2 certification. The same airframe now carries the TVC project.',
    categories: ['Rocketry', 'Mechanical Design'],
    status: 'Certified',
    period: 'Report May 2025',
    role: 'Designer, builder and flyer',
    cover: { src: l2Thumb, alt: 'OpenRocket model of the Level 2 rocket', light: true },
    featured: true,
    tags: ['OpenRocket', 'Fiberglass', 'Dual deploy', 'Teensy 4.1', 'Tripoli'],
    facts: [
      { label: 'Impulse class', value: 'J (640–5,120 N·s band)' },
      { label: 'Airframe', value: '4″ body, 38 mm mount' },
      { label: 'Recovery', value: '18″ drogue / 50″ main' },
      { label: 'Main deploy', value: '200 ft' },
    ],
    overview: [
      'The Level 2 certification project, undertaken through the Tripoli Rocketry Association, set out to design, build, and fly a high-power rocket with total impulse between 640.01 N·s (J-class) and 5,120.00 N·s (L-class), satisfying all written and flight requirements of the Tripoli Unified Safety Code (TUSC) and FAA regulation FAR 101.25.',
      'Beyond certification, the vehicle was designed as the airframe for my thrust vector control work, so its avionics bay and aft coupler interface were planned with that upgrade in mind.',
    ],
    objectives: [
      'Meet all Tripoli Level 2 written and flight requirements (TUSC, FAR 101.25).',
      'Demonstrate structural design, stability analysis and recovery-system integration.',
      'Validate avionics timing, dual-deploy sequencing and data logging ahead of TVC.',
    ],
    approach: [
      {
        heading: 'Airframe and structures',
        body: [
          'The airframe is built around a 38 mm motor tube bonded to a 4″ body tube with precision centering rings, with three epoxy-mounted fins in the aft section for stability through ascent and descent. Centering rings and bulkheads were aligned and epoxied to tight tolerances, and shock-cord attachment points were integrated into forward and aft bulkheads for reliable dual deployment.',
          'Custom fins were cut from 1/8″ fiberglass stock, and airframe processing was done in the UW–Madison composites lab.',
        ],
        figures: [
          { src: l2FinCut, alt: 'Cutting a fin from fiberglass sheet', caption: 'Cutting the custom fin design out of 1/8″ fiberglass stock.' },
          { src: l2Body, alt: 'Red body tubes on a workbench in the composites lab', caption: 'Airframe processing in the composites lab at UW–Madison.' },
        ],
      },
      {
        heading: 'Avionics',
        body: [
          'A forward avionics bay houses a Teensy 4.1 for real-time control, a BNO055 IMU for attitude sensing, an altimeter for altitude telemetry, and an Apple AirTag for post-flight tracking, all battery-powered and logging to a micro SD card.',
          'Flight software runs as a state machine that records simulated thrust-vector-control outputs and sequences drogue deployment at apogee followed by main deployment at 200 ft, validating timing and logging for the TVC program.',
        ],
      },
      {
        heading: 'Recovery',
        body: [
          'Recovery uses a dual-deploy architecture: an 18 in drogue sized with empirical equations and a 50 in main selected for a 5–9 lb descent weight. Each is attached with appropriately rated Kevlar shock cord and shielded by fire-resistant cloth during ejection, keeping touchdown velocities within Tripoli’s limits.',
        ],
      },
      {
        heading: 'Pre-flight analysis and certification',
        body: [
          'Pre-flight analysis included predictions of maximum altitude, range, and descent profiles per Tripoli guidelines, reviewed and approved by the certifying authority. Certification covered motor inspection, nozzle-alignment checks, in-flight observation and post-flight hardware examination of vehicle integrity and recovery performance.',
          'Cost accounting tracked the motor, nose cone, altimeter and recovery hardware, with avionics included and TVC hardware deferred to the TVC report.',
        ],
      },
    ],
    hardware: ['4″ body tube, 38 mm motor mount', '1/8″ fiberglass fins', 'Teensy 4.1, BNO055 IMU, altimeter', 'Apple AirTag tracker', '18″ drogue and 50″ main parachutes, Kevlar shock cord'],
    software: ['OpenRocket (stability and flight simulation)', 'C++ flight software state machine'],
    results: ['Earned Tripoli Level 2 high-power rocketry certification.', 'Flight-proved the avionics bay and dual-deploy sequencing later reused by the TVC vehicle.'],
    gallery: [
      { src: l2Or, alt: 'OpenRocket side profile of the Level 2 rocket', caption: 'OpenRocket model of the Level 2 vehicle.', light: true, wide: true },
      { src: l2Motor, alt: 'Manufacturer thrust curve plot', caption: 'Thrust data from the manufacturer for the Aerotech J825 motor.', light: true },
      { src: l2FinDraw, alt: 'Fin outline drawn on fiberglass', caption: 'Laying out the fin profile.' },
      { src: l2Tools, alt: 'Tools and materials on the bench', caption: 'Build in progress.' },
    ],
    docs: [
      { label: 'Level 2 certification report', href: '/assets/pdf/L2_Report.pdf', note: 'PDF' },
      { label: 'OpenRocket model (.ork)', href: '/assets/pdf/BryceQuintonL2.ork', note: 'Open in OpenRocket' },
    ],
    related: ['level-1-certification', 'thrust-vector-control'],
  },

  // ---------------------------------------------------------------- Level 1
  {
    slug: 'level-1-certification',
    title: 'High-Power Rocketry: Level 1',
    subtitle: 'Tripoli Level 1 certification flight on an I-class motor, simulated end to end in OpenRocket before the first cut.',
    summary: 'Built, simulated and flew an I-class high-power rocket to earn Tripoli Level 1 certification. Apogee matched the OpenRocket prediction of about 1,200 ft.',
    categories: ['Rocketry'],
    status: 'Certified',
    role: 'Builder and flyer',
    cover: { src: l1Takeoff, alt: 'Level 1 rocket lifting off on a smoke trail against blue sky' },
    tags: ['OpenRocket', 'Apogee kit', 'I-class motor', 'Tripoli Wisconsin'],
    facts: [
      { label: 'Apogee', value: '≈ 1,200 ft' },
      { label: 'Launch rail', value: '8 ft' },
      { label: 'Motor class', value: 'I' },
      { label: 'Club', value: 'Tripoli Wisconsin' },
    ],
    overview: [
      'The Level 1 project began with a clear objective: design, build, and fly a high-power rocket that satisfies every Tripoli Rocketry Association requirement for Level 1 certification. I built from an Apogee Rocketry kit (precision-cut airframe tubing, pre-slotted fins, motor-mount tube and recovery hardware) and modeled and simulated the full rocket and flight profile in OpenRocket before breaking out the glue.',
    ],
    objectives: [
      '<strong>Propulsion class:</strong> fly a commercially certified H or I motor (160.01–640.00 N·s total impulse).',
      '<strong>Static stability:</strong> at least one caliber between center of pressure and center of gravity.',
      '<strong>Recovery:</strong> an adequate recovery system with reliable in-flight deployment.',
      '<strong>Flight performance:</strong> a stable, controlled flight and recovery under a Tripoli Range Safety Officer.',
    ],
    approach: [
      {
        heading: 'Build',
        body: ['Each step was planned for structural integrity and reliable flight performance:'],
        list: [
          '<strong>Motor mount:</strong> epoxied the motor tube into the lower airframe, aligned on the central axis.',
          '<strong>Fins:</strong> glued pre-slotted fins, faired root and tip edges, and applied structural fillets.',
          '<strong>Recovery:</strong> installed shock cord and parachute, anchoring the Kevlar harness to an internal bulkplate.',
          '<strong>Nose cone:</strong> epoxied to the forward body tube for a seamless joint.',
          '<strong>Finish:</strong> two-tone paint scheme for visibility.',
        ],
      },
      {
        heading: 'Simulation',
        body: ['OpenRocket was used to model the airframe, motor and recovery system and run virtual launches predicting altitude, velocity and stability margin, confirming stability throughout flight, the required apogee and correct deployment timing.'],
        figures: [
          { src: l1Or, alt: 'OpenRocket side profile of the Level 1 rocket', caption: 'OpenRocket model of the full rocket assembly.', light: true, wide: true },
          { src: l1Sim, alt: 'OpenRocket plot of altitude, vertical velocity and acceleration versus time', caption: 'Simulated altitude, vertical velocity and acceleration vs. time.', light: true },
        ],
      },
    ],
    results: [
      'Mounted on an 8 ft rail with an I-class motor, the rocket lifted off cleanly, flew straight, and reached apogee at approximately 1,200 ft, matching the OpenRocket prediction.',
      'The parachute deployed at apogee; high winds carried the rocket nearly a mile downrange before it was recovered intact.',
      'Awarded Tripoli Level 1 certification the same afternoon.',
    ],
    lessons: [
      'Single deployment at apogee leaves a vehicle exposed to wind drift for the whole descent. My Level 2 vehicle moved to dual deployment, with a small drogue at apogee and the main at 200 ft.',
    ],
    gallery: [{ src: l1Wall, alt: 'Flight-proven Level 1 rocket mounted on a wall', caption: 'Flight-proven Level 1 rocket on display.' }],
    related: ['level-2-certification', 'thrust-vector-control'],
  },

  // ---------------------------------------------------------------- STD
  {
    slug: 'space-trash-deorbiter',
    title: 'Space Trash Deorbiter',
    subtitle: 'Senior design: a multi-target active debris removal system that captures defunct satellites and deorbits them within a week.',
    summary:
      'An autonomous spacecraft concept for capturing and deorbiting LEO debris: a bipropellant kick stage deploys seven hydrazine-powered capture vehicles that rendezvous with, grapple and deorbit defunct satellites.',
    categories: ['Spacecraft', 'Controls & GNC', 'Research & Engineering'],
    status: 'Team project',
    period: 'Spring 2025',
    role: 'Team member, Dumpster Dynamics (EMA 569 Senior Design)',
    cover: { src: stdAssembly, alt: 'CAD render of the Space Trash Deorbiter assembly', light: true },
    featured: true,
    tags: ['Orbital mechanics', 'ADR', 'GNC', 'FEA', 'Propulsion sizing'],
    facts: [
      { label: 'Kick stage Δv', value: '3.02 km/s' },
      { label: 'Max Δv per STD', value: '183 m/s' },
      { label: 'STD fueled mass', value: '≈ 400 kg' },
      { label: 'Deorbit time', value: '≤ 1 week' },
    ],
    overview: [
      'The escalating accumulation of debris in Low-Earth Orbit threatens operational spacecraft and future missions, which calls for Active Debris Removal (ADR) beyond passive mitigation. Our team, Dumpster Dynamics, designed a multi-target Space Trash De-Orbiter (STD) system.',
    ],
    problem: [
      'Capturing an uncooperative, possibly tumbling satellite requires autonomous rendezvous, attitude matching and a grapple robust to operational loads, followed by a disposal that creates no ground-impact hazard.',
    ],
    objectives: [
      'Deliver multiple capture vehicles to several operational orbits on a single launch.',
      'Rendezvous with and capture targets tumbling at up to 10°/s.',
      'Deorbit each captured satellite within one week of capture.',
      'Ensure complete atmospheric burn-up per NASA-STD 8719.14.',
    ],
    approach: [
      {
        heading: 'Two-stage architecture',
        body: [
          'A dedicated kick stage with a high-performance MMH/NTO bipropellant system serves as carrier and deployment platform. Launched on a SpaceX Falcon 9, it delivers seven individual STDs to designated orbits targeting defunct Starlink satellites.',
          'Each STD is self-contained, with a monopropellant hydrazine propulsion system (3100 N thrust), attitude control for managing tumbling targets, and GNC for autonomous operation. After release, STDs perform phasing maneuvers to rendezvous with their assigned target.',
        ],
      },
      {
        heading: 'Capture and attitude matching',
        body: ['Capture uses a four-point armature gripping mechanism analyzed to withstand operational loads. Before docking, the STD must match the angular velocity of the tumbling target; the required control torque history was solved with an ODE model.'],
        figures: [{ src: stdTorque, alt: 'Plot of required input torque versus time for three axes', caption: 'Input torque required for the STD to match the target satellite’s angular velocity during docking.', light: true }],
      },
      {
        heading: 'Structures and launch loads',
        body: ['Structural analysis confirmed the kick stage and STD frames withstand launch loads (up to 6 g axial and 3.5 g lateral) and operational stresses with NASA safety factors. Thermal analysis verified the atmospheric burn-up strategy.'],
        figures: [{ src: stdFea, alt: 'Finite element stress plot of the kick stage frame', caption: 'FEA of the kick stage mounting frame under Falcon 9 loading (2 g vertical, 3.5 g lateral).', light: true }],
      },
    ],
    results: [
      'Mission Δv: 3.02 km/s for the kick stage and a maximum of 183 m/s per STD.',
      'Estimated STD fueled mass of approximately 400 kg.',
      'A scalable multi-deployment concept for ADR, presented at the Mechanical Engineering Design Exposition.',
    ],
    gallery: [{ src: stdExpo, alt: 'The Dumpster Dynamics team standing beside their poster at the design expo', caption: 'The Dumpster Dynamics team at the Mechanical Engineering Design Exposition.', wide: true }],
    docs: [{ label: 'System drawing packet', href: '/assets/pdf/DrawingPacket.pdf', note: '28-page PDF, EMA 569, May 2025' }],
    related: ['thrust-vector-control', 'aerodynamics-analysis'],
  },

  // ---------------------------------------------------------------- WiSP
  {
    slug: 'wisconsin-space-program',
    title: 'Wisconsin Space Program',
    subtitle: 'Propulsion lead on a student-built LOX/IPA liquid rocket engine, from cryogenic servo valves to hot fire.',
    summary: 'Led propulsion on UW–Madison’s student liquid rocket engine. I designed cryogenic LOX servo valves and the team carried the engine from cold flow to its first hot fire.',
    categories: ['Rocketry', 'Mechanical Design'],
    status: 'Complete',
    statusNote: 'Involvement spanned my time at UW–Madison.',
    period: 'Sept 2023 – 2026',
    role: 'Propulsion team lead',
    cover: { src: wispColdflow, alt: 'Cold flow test of the LOX/IPA engine venting vapor on a test stand outdoors' },
    tags: ['LOX/IPA', 'Cryogenics', 'Servo valves', 'Waterjet', 'Python'],
    overview: [
      'The Wisconsin Space Program (WiSP) is a student-led organization at the University of Wisconsin–Madison that designs, develops and tests a liquid oxygen / isopropyl alcohol (LOX/IPA) bipropellant rocket engine.',
    ],
    approach: [
      {
        heading: 'Cryogenic LOX servo valves',
        body: [
          'As propulsion team lead I designed servo-actuated valves for the engine’s LOX system, focused on reliable operation at cryogenic temperatures. Torque from RC servos is transmitted to the valve actuators through custom waterjet-cut gears.',
          'During cold flow testing the valves initially froze. The redesign increased gear reduction, improved cable management, and repositioned servos and limit switches away from cryogenic fittings and gear meshes, giving a more robust and maintainable system.',
        ],
        figures: [{ src: wispServo, alt: 'Redesigned LOX servo valve with waterjet-cut gears', caption: 'LOX servo valve redesign.' }],
      },
      {
        heading: 'System-level analysis',
        body: ['Implemented system-level analysis in Python to optimize engine design points for the desired flight profile.'],
      },
    ],
    results: [
      'Contributed to the successful hot-fire test of Wisconsin’s first collegiate bipropellant rocket engine.',
      'Manufactured WiSP’s first liquid rocket engine in preparation for static testing.',
      'Also designed the CAD for 3D-printed air brakes and helped fabricate a Level 3 high-power rocket for the Spaceport America Cup.',
    ],
    lessons: [
      'Cryogenic hardware fails in ways bench tests don’t show: icing at the valve froze the first design. Torque margin through gear reduction and keeping electronics away from cold fittings fixed it.',
    ],
    related: ['launch-latch', 'level-2-certification'],
  },

  // ---------------------------------------------------------------- Launch Latch
  {
    slug: 'launch-latch',
    title: 'The Launch Latch',
    subtitle: 'Senior design: a portable, remotely actuated propellant quick-disconnect tower for a nitrous-oxide liquid rocket.',
    summary: 'A spring-actuated quick-disconnect tower that remotely fills and disconnects a self-pressurizing N₂O oxidizer line at launch, with structural, thermal and dynamic analysis behind it.',
    categories: ['Mechanical Design', 'Rocketry', 'Research & Engineering'],
    status: 'Team project',
    period: 'Fall 2024',
    role: 'Team member, Launch Lugs Ltd. (EMA 469 Senior Design)',
    cover: { src: llCad, alt: 'CAD render of the Launch Latch tower', light: true },
    tags: ['SolidWorks', 'MATLAB ode45', 'Structural analysis', 'Prototype'],
    facts: [
      { label: 'Fill target', value: '122 fl oz in 60 s' },
      { label: 'N₂O pressure', value: '≈ 750 psi' },
      { label: 'System weight', value: '< 200 lb' },
      { label: 'Design life', value: '≥ 50 launches' },
    ],
    overview: [
      'WiSP is developing a liquid-fueled rocket using isopropyl alcohol as fuel and nitrous oxide (N₂O) as oxidizer. Our senior design team, Launch Lugs Ltd., developed the system that safely fills the oxidizer tank and decouples from the rocket at launch.',
    ],
    problem: [
      'Nitrous oxide is held above its saturation pressure of roughly 750 psi to maximize density and use its self-pressurizing ability. Unlike isopropanol it cannot be loaded by hand: it must be handled remotely, and supplied just before launch to minimize vaporization and venting losses. That requires a quick-disconnect that reliably decouples the fueling apparatus during the launch sequence.',
    ],
    objectives: [
      'Fill 122 fl. oz. of liquid oxidizer within 60 seconds.',
      'Enable remote propellant drainage in a launch abort.',
      'Operate in extreme temperatures, wind and dust with total weight under 200 lb.',
      'UV-stable, corrosion-resistant materials for a life of at least 50 launches.',
    ],
    approach: [
      {
        heading: 'Three subsystems',
        body: [],
        list: [
          '<strong>Support structure:</strong> steel, adjustable for different rocket sizes, launch configurations and propellant systems, and portable enough for remote launch sites.',
          '<strong>Actuation mechanism:</strong> a spring-loaded linear bearing retracts the fueling valve and electronics out of the exhaust plume, giving rapid, reliable disconnection. A spring design was chosen over pneumatic, rack-and-pinion and electric linear actuator options for speed, cost and simple control.',
          '<strong>Fluid disconnect valve:</strong> designed as an actuated bayonet connector with a motorized twist-lock; the prototype used an off-the-shelf ball-latching disconnect actuated by a linear solenoid.',
        ],
        figures: [
          { src: llFillPort, alt: 'Diagram of the flight-side N2O fill port and clip', caption: 'Flight-side N₂O fill port that the Launch Latch interfaces with.', light: true },
          { src: llQd, alt: 'Cross-section of the quick-disconnect coupling', caption: 'Quick-disconnect cross-section used in retention analysis.', light: true },
        ],
      },
      {
        heading: 'Analysis',
        body: [
          'A rigid-body tipping analysis about the front edge showed no counterweight is required, with roughly 800 in·lb of margin. The support arm was sized against buckling and axial yielding across wall thickness and width. The plume’s thermal environment was modeled to set the required stroke length, and spring retraction was simulated with MATLAB <code>ode45</code> including Coulomb damping to select a spring constant that clears the plume quickly without large impact shocks.',
        ],
        figures: [
          { src: llTip, alt: 'Plot of tipping moment versus counterweight', caption: 'Tipping moment vs. counterweight: the zero crossing sits at a negative counterweight, so none is needed.', light: true },
          { src: llArm, alt: 'Plot of support wall thickness versus support width for buckling and yielding', caption: 'Support-arm sizing: required wall thickness vs. width for buckling and axial yielding.', light: true },
          { src: llPlume, alt: 'Plot of air temperature versus distance from the rocket plume', caption: 'Air temperature vs. distance from the launch line of action at different times.', light: true },
          { src: llRetract, alt: 'Plot of displacement versus time for different spring constants', caption: 'Standoff-bar displacement vs. time for different spring constants (ode45).', light: true },
        ],
      },
    ],
    results: [
      'Built a full-size prototype of the tower, arm and actuation mechanism.',
      'Testing plan covers pressure, leak and functionality tests.',
    ],
    gallery: [
      { src: llPrototype, alt: 'Full-size Launch Latch prototype in an office, a banana on the base for scale', caption: 'Full-size prototype of the Launch Latch (banana for scale).' },
      { src: llSchematic, alt: 'Schematic of the rocket, fill line and N2O supply', caption: 'Concept schematic: tower, fill line and N₂O supply.', light: true },
    ],
    docs: [
      { label: 'Launch Latch final report', href: '/assets/pdf/LaunchLatchReport.pdf', note: '90-page PDF, Dec 2024' },
      { label: 'Support arm optimization calculator', href: '/assets/pdf/ArmOptimization.pdf', note: 'MATLAB, PDF' },
    ],
    related: ['wisconsin-space-program'],
  },

  // ---------------------------------------------------------------- Aero
  {
    slug: 'aerodynamics-analysis',
    title: 'Airfoil & Finite-Wing Aerodynamics',
    subtitle: 'Thin airfoil theory, a vortex panel solver and lifting-line theory, checked against XFLR5 across Mach, camber, taper and aspect ratio.',
    summary: 'Built MATLAB solvers for thin airfoil theory, the vortex panel method and Prandtl lifting-line theory, then validated them against XFLR5 for NACA airfoils and finite wings.',
    categories: ['Simulation & Software', 'Research & Engineering'],
    status: 'Complete',
    period: 'Fall 2025',
    role: 'Individual project (EMA 521, Aerodynamics)',
    cover: { src: aeroCl, alt: 'Plot of lift coefficient versus angle of attack from three methods', light: true },
    tags: ['MATLAB', 'XFLR5', 'Vortex panel', 'Lifting line', 'NACA 2412'],
    facts: [
      { label: 'Baseline airfoil', value: 'NACA 2412' },
      { label: 'XFLR5 panels', value: '200' },
      { label: 'Re (XFLR5)', value: '100,000' },
      { label: 'Fourier terms', value: '16' },
    ],
    overview: [
      'A final project comparing classical aerodynamic models with numerical tools. The 2-D half predicts lift and drag of NACA 4-digit airfoils three ways; the 3-D half applies Prandtl’s lifting-line theory to elliptic, straight and tapered wings.',
    ],
    approach: [
      {
        heading: '2-D: three ways to predict lift',
        body: [
          'Thin airfoil theory gives a closed-form lift curve from the camber-line slope. A vortex panel method (linear vorticity, no-penetration boundary condition, Kutta condition at the trailing edge) solves the airfoil numerically, and XFLR5 with 200 panels at Re = 100,000 provides a viscous reference.',
          'Both inviscid methods track XFLR5 lift from about −1° to 7°. Beyond ~8° neither can capture separation and stall. The panel method matches the shape of the drag polar but under-predicts magnitude because it has no skin friction, the dominant drag source on a slender body.',
        ],
        figures: [
          { src: aeroCl, alt: 'Lift coefficient versus angle of attack, three methods', caption: 'C<sub>l</sub> vs. α for NACA 2412: thin airfoil theory, vortex panel method and XFLR5.', light: true },
          { src: aeroCd, alt: 'Drag coefficient versus angle of attack, panel method and XFLR5', caption: 'C<sub>d</sub> vs. α: the panel method misses skin-friction drag.', light: true },
        ],
      },
      {
        heading: 'Compressibility and camber location',
        body: [
          'The Prandtl–Glauert correction was applied to the panel method at Ma = 0.1, 0.4 and 0.7 and compared with XFLR5’s Kármán–Tsien correction. Lift-curve slope rises with Mach, and stall onset moves to lower angles of attack, which limits the panel method at high subsonic Mach.',
          'Moving maximum camber aft (NACA 2212 → 2512 → 2812) reduced agreement with XFLR5. At low Mach, aft camber stalled earlier; at Ma = 0.7 the trend reversed and aft camber resisted stall better.',
        ],
        figures: [
          { src: aeroMach, alt: 'Lift coefficient with Prandtl-Glauert correction at three Mach numbers', caption: 'Prandtl–Glauert corrected panel-method lift at Ma = 0.1, 0.4, 0.7.', light: true },
          { src: aeroCamber, alt: 'Lift curves for three camber locations', caption: 'Effect of max-camber location (NACA 2212/2512/2812) at Ma = 0.1.', light: true },
        ],
      },
      {
        heading: '3-D: lifting-line theory',
        body: [
          'For an elliptic wing the circulation distribution, lift curve and induced drag follow in closed form. The general solution expands circulation in a 16-term Fourier sine series solved at 16 span stations; coefficients converge after roughly 5–6 terms. Taper-ratio and aspect-ratio studies (NACA 0012, AR = 6, evaluated in XFLR5 at 50 m/s) quantify the induced-drag factor δ and lift-slope factor τ.',
        ],
        figures: [
          { src: aeroGamma, alt: 'Elliptic circulation distribution across the span', caption: 'Elliptic-wing circulation across the span, α as parameter.', light: true },
          { src: aeroN, alt: 'General solution circulation for increasing number of terms', caption: 'General solution with the number of Fourier terms N as parameter.', light: true },
          { src: aeroTaper, alt: 'Delta versus taper ratio', caption: 'Induced-drag factor δ vs. taper ratio.', light: true },
          { src: aeroAr, alt: 'Lift coefficient versus angle of attack for four aspect ratios', caption: 'Lift curves for AR = 3, 6, 12, 20.', light: true },
        ],
      },
    ],
    equations: [
      { label: 'Thin airfoil lift', tex: 'c_l = 2\\pi\\,(\\alpha - \\alpha_{L=0})' },
      { label: 'Kutta condition', tex: '\\gamma_{\\text{TE}} = 0' },
      { label: 'Prandtl–Glauert correction', tex: 'c_l = \\dfrac{c_{l,0}}{\\sqrt{1-M_\\infty^{2}}}' },
      { label: 'General lifting-line solution', tex: '\\Gamma(\\theta) = 2 b V_\\infty \\sum_{n=1}^{N} A_n \\sin n\\theta' },
      { label: 'Induced drag', tex: 'C_{D,i} = \\dfrac{C_L^{2}}{\\pi e\\, AR},\\quad e = \\dfrac{1}{1+\\delta}' },
    ],
    software: ['MATLAB (thin airfoil, vortex panel, lifting-line solvers)', 'XFLR5 (viscous 2-D and 3-D reference)'],
    gallery: [{ src: aeroXflrMach, alt: 'XFLR5 lift curves at three Mach numbers', caption: 'XFLR5 compressibility-corrected lift curves showing earlier stall with Mach.', light: true }],
    docs: [{ label: 'EMA 521 final project report', href: '/assets/pdf/Quinton_FinalProjectReport.pdf', note: '19-page PDF, Dec 2025' }],
    related: ['thrust-vector-control', 'space-trash-deorbiter'],
  },

  // ---------------------------------------------------------------- Collins
  {
    slug: 'collins-aerospace',
    title: 'Collins Aerospace Engineering',
    subtitle: 'Two engineering co-ops in Mechanical Power Conversion: test-data automation, a root-cause investigation, and structural dynamics.',
    summary: 'MATLAB test-data automation, a long-running root-cause investigation and 20+ engineering changes, then structural-dynamics testing and analysis on jet engine accessories.',
    categories: ['Research & Engineering', 'Simulation & Software', 'Mechanical Design'],
    status: 'Complete',
    period: 'Jan 2024 – Dec 2025',
    role: 'Engineering co-op (two rotations), Rockford, IL',
    cover: { src: colGearbox, alt: 'Aerospace accessory gearbox product image' },
    tags: ['MATLAB', 'Root cause', 'CMM', 'STAR-CCM+', 'Optimization'],
    overview: [
      'Two seven-month co-ops at Collins Aerospace in Rockford, Illinois, in Mechanical Power Conversion: pumps, gearboxes and air turbine starters for military and commercial jet engines. Details here are limited to publicly shareable, non-proprietary descriptions.',
    ],
    approach: [
      {
        heading: 'Sustainability Project Engineer co-op (Jan – Aug 2024)',
        body: ['Production support for jet engine accessories in the sustainability department.'],
        list: [
          '<strong>Data automation:</strong> wrote an original MATLAB script for final-assembly acceptance test data processing on the F135 dual vane pump, eliminating about 95% of manual processing time (hours to seconds).',
          '<strong>Root-cause investigation:</strong> analyzed and compiled data that uncovered the root cause in a 10-year investigation, overlaying CMM inspection data with thermal/CFD analysis results.',
          '<strong>Engineering changes:</strong> completed more than 20 change requests improving reliability and producibility across pumps, gearboxes and air turbine starters.',
        ],
      },
      {
        heading: 'Structural Dynamics Engineer co-op (Jun – Dec 2025)',
        body: ['Structural dynamics team for New Product Introduction in Mechanical Power Conversion.'],
        list: [
          'Led dynamic testing and analysis for turbomachinery stability characterization on a next-generation military engine program.',
          'Analyzed the dynamic response of hydrodynamic and hydrostatic fluid bearings with CFD in STAR-CCM+ to assess design feasibility.',
          'Modernized analysis tools from Fortran to MATLAB and applied genetic and derivative-based algorithms to find optimal solutions to gearbox design requirements.',
        ],
      },
    ],
    gallery: [
      { src: colTeam, alt: 'Co-op team in business attire in front of a fighter jet photo', caption: 'Mechanical Power Conversion co-op team.' },
      { src: colSign, alt: 'Co-ops standing beside the Collins Aerospace sign', caption: 'Back at Collins Aerospace in Rockford, IL.' },
      { src: colChuck, alt: 'Bryce with a Collins technical fellow on the Wisconsin Union Terrace', caption: 'With Chuck, technical fellow from the root-cause investigation, on the Wisconsin Union Terrace.' },
    ],
    related: ['aerodynamics-analysis'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = ['thrust-vector-control', 'level-2-certification', 'space-trash-deorbiter'].map(
  (s) => getProject(s)!,
);
