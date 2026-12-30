// The resource library. One line per file, in the order it should appear.
//
// To add a file: put the PDF in its folder, then copy a line and change it.
//   competition  'SJPO' or 'SPhO'
//   type         'Handout', 'Solution', 'Past Exams' or 'Others'
//   topic        files with the same competition and topic share a row
//   file         path to the PDF (or use url: 'https://...' for something hosted elsewhere)
//   pages, mb    optional, shown under the link
//   note         optional, shown instead of pages and size
//   about        optional description, for files with no entry in FIZIKA_TOPICS below
//
// A handout whose topic has no solution says so until you add the solution.

window.FIZIKA_RESOURCES = [
    { competition: 'SJPO', type: 'Handout', topic: 'Mechanics I', file: 'sjpo-resources/Core/Handouts/1. SJPO Mechanics I.pdf', pages: 23, mb: 4.5 },
    { competition: 'SJPO', type: 'Solution', topic: 'Mechanics I', file: 'sjpo-resources/Core/Solutions/1. SJPO Mechanics I.pdf', pages: 24, mb: 4.6 },
    { competition: 'SJPO', type: 'Handout', topic: 'Mechanics II', file: 'sjpo-resources/Core/Handouts/2. SJPO Mechanics II.pdf', pages: 17, mb: 1.7 },
    { competition: 'SJPO', type: 'Solution', topic: 'Mechanics II', file: 'sjpo-resources/Core/Solutions/2. SJPO Mechanics II.pdf', pages: 18, mb: 1.7 },
    { competition: 'SJPO', type: 'Handout', topic: 'Mechanics III', file: 'sjpo-resources/Core/Handouts/3. SJPO Mechanics III.pdf', pages: 17, mb: 4.7 },
    { competition: 'SJPO', type: 'Solution', topic: 'Mechanics III', file: 'sjpo-resources/Core/Solutions/3. SJPO Mechanics III.pdf', pages: 18, mb: 4.7 },
    { competition: 'SJPO', type: 'Handout', topic: 'Mechanics IV', file: 'sjpo-resources/Core/Handouts/4. SJPO Mechanics IV.pdf', pages: 29, mb: 5.8 },
    { competition: 'SJPO', type: 'Solution', topic: 'Mechanics IV', file: 'sjpo-resources/Core/Solutions/4. SJPO Mechanics IV.pdf', pages: 30, mb: 5.8 },
    { competition: 'SJPO', type: 'Handout', topic: 'E/M I', file: 'sjpo-resources/Core/Handouts/5. SJPO EM I.pdf', pages: 25, mb: 5.1 },
    { competition: 'SJPO', type: 'Solution', topic: 'E/M I', file: 'sjpo-resources/Core/Solutions/5. SJPO EM I.pdf', pages: 25, mb: 5.1 },
    { competition: 'SJPO', type: 'Handout', topic: 'E/M II', file: 'sjpo-resources/Core/Handouts/6. SJPO EM II.pdf', pages: 26, mb: 1.9 },
    { competition: 'SJPO', type: 'Solution', topic: 'E/M II', file: 'sjpo-resources/Core/Solutions/6. SJPO EM II.pdf', pages: 27, mb: 1.9 },
    { competition: 'SJPO', type: 'Handout', topic: 'E/M III', file: 'sjpo-resources/Core/Handouts/7. SJPO EM III.pdf', pages: 21, mb: 3.9 },
    { competition: 'SJPO', type: 'Solution', topic: 'E/M III', file: 'sjpo-resources/Core/Solutions/7. SJPO EM III.pdf', pages: 30, mb: 4.7 },
    { competition: 'SJPO', type: 'Handout', topic: 'E/M IV', file: 'sjpo-resources/Core/Handouts/8. SJPO EM IV.pdf', pages: 21, mb: 3.4 },
    { competition: 'SJPO', type: 'Solution', topic: 'E/M IV', file: 'sjpo-resources/Core/Solutions/8. SJPO EM IV.pdf', pages: 23, mb: 3.4 },
    { competition: 'SJPO', type: 'Handout', topic: 'Thermodynamics', file: 'sjpo-resources/Core/Handouts/9. SJPO Thermo.pdf', pages: 19, mb: 1.2 },
    { competition: 'SJPO', type: 'Past Exams', topic: '2026 Solutions', file: 'sjpo-resources/Past Exams/SJPO 2026 Solutions (Unofficial).pdf', pages: 14, mb: 0.3, about: 'Unofficial solutions to the 2026 General Round paper, made by FIZIKA.' },
    { competition: 'SJPO', type: 'Past Exams', topic: 'Past papers', url: 'https://phoxiv.org/olympiads/sjpo', note: 'On phoXiv', about: 'Past papers, hosted by phoXiv.' },

    { competition: 'SPhO', type: 'Handout', topic: 'Math Preliminaries', file: 'spho-resources/Handouts/0. SPhO Math Preliminaries.pdf', pages: 14, mb: 0.5 },
    { competition: 'SPhO', type: 'Solution', topic: 'Math Preliminaries', file: 'spho-resources/Solutions/0. SPhO Math Preliminaries (Solutions).pdf', pages: 16, mb: 0.5 },
    { competition: 'SPhO', type: 'Handout', topic: 'Kinematics', file: 'spho-resources/Handouts/1. SPhO Kinematics.pdf', pages: 16, mb: 1.3 },
    { competition: 'SPhO', type: 'Solution', topic: 'Kinematics', file: 'spho-resources/Solutions/1. SPhO Kinematics (Solutions).pdf', pages: 28, mb: 1.6 },
    { competition: 'SPhO', type: 'Handout', topic: 'Dynamics', file: 'spho-resources/Handouts/2. SPhO Dynamics.pdf', pages: 28, mb: 1.4 },
    { competition: 'SPhO', type: 'Solution', topic: 'Dynamics', file: 'spho-resources/Solutions/2. SPhO Dynamics (Solutions).pdf', pages: 43, mb: 1.8 },
    { competition: 'SPhO', type: 'Handout', topic: 'Oscillations', file: 'spho-resources/Handouts/3. SPhO Oscillations.pdf', pages: 17, mb: 1.1 },
    { competition: 'SPhO', type: 'Solution', topic: 'Oscillations', file: 'spho-resources/Solutions/3. SPhO Oscillations (Solutions).pdf', pages: 29, mb: 1.3 },
    { competition: 'SPhO', type: 'Handout', topic: 'Rotation', file: 'spho-resources/Handouts/4. SPhO Rotation.pdf', pages: 22, mb: 1.9 },
    { competition: 'SPhO', type: 'Solution', topic: 'Rotation', file: 'spho-resources/Solutions/4. SPhO Rotation (Solutions).pdf', pages: 35, mb: 2.0 },
    { competition: 'SPhO', type: 'Handout', topic: 'Gravitation', file: 'spho-resources/Handouts/5. SPhO Gravitation.pdf', pages: 24, mb: 1.4 },
    { competition: 'SPhO', type: 'Solution', topic: 'Gravitation', file: 'spho-resources/Solutions/5. SPhO Gravitation (Solutions).pdf', pages: 33, mb: 1.8 },
    { competition: 'SPhO', type: 'Handout', topic: 'Electrostatics', file: 'spho-resources/Handouts/6. SPhO Electrostatics.pdf', pages: 17, mb: 0.9 },
    { competition: 'SPhO', type: 'Solution', topic: 'Electrostatics', file: 'spho-resources/Solutions/6. SPhO Electrostatics (Solutions).pdf', pages: 32, mb: 1.4 },
    { competition: 'SPhO', type: 'Handout', topic: 'DC Circuits', file: 'spho-resources/Handouts/7. SPhO DC Circuits.pdf', pages: 18, mb: 2.4 },
    { competition: 'SPhO', type: 'Solution', topic: 'DC Circuits', file: 'spho-resources/Solutions/7. SPhO DC Circuits (Solutions).pdf', pages: 28, mb: 3.1 },
    { competition: 'SPhO', type: 'Handout', topic: 'Magnetism & Lorentz Force', file: 'spho-resources/Handouts/8. SPhO Magnetism & Lorentz Force.pdf', pages: 22, mb: 1.6 },
    { competition: 'SPhO', type: 'Solution', topic: 'Magnetism & Lorentz Force', file: 'spho-resources/Solutions/8. SPhO Magnetostatics & Lorentz Force (Solutions).pdf', pages: 33, mb: 2.1 },
    { competition: 'SPhO', type: 'Handout', topic: 'Electromagnetic Induction', file: 'spho-resources/Handouts/9. SPhO Electromagnetic Induction.pdf', pages: 17, mb: 1.1 },
    { competition: 'SPhO', type: 'Solution', topic: 'Electromagnetic Induction', file: 'spho-resources/Solutions/9. SPhO Electromagnetic Induction (Solutions).pdf', pages: 30, mb: 1.3 },
    { competition: 'SPhO', type: 'Handout', topic: 'AC & RLC Circuits', file: 'spho-resources/Handouts/10. SPhO AC & RLC Circuits.pdf', pages: 21, mb: 1.3 },
    { competition: 'SPhO', type: 'Handout', topic: 'Ideal Gases & Thermodynamic Laws', file: 'spho-resources/Handouts/11. SPhO Ideal Gases & Thermodynamic Laws.pdf', pages: 21, mb: 0.7 },
    { competition: 'SPhO', type: 'Solution', topic: 'Ideal Gases & Thermodynamic Laws', file: 'spho-resources/Solutions/11. SPhO Ideal Gases & Thermodynamic Laws (Solutions).pdf', pages: 28, mb: 0.8 },
    { competition: 'SPhO', type: 'Handout', topic: 'Heat Transfer', file: 'spho-resources/Handouts/12. SPhO Heat Transfer.pdf', pages: 7, mb: 0.4 },
    { competition: 'SPhO', type: 'Solution', topic: 'Heat Transfer', file: 'spho-resources/Solutions/12. SPhO Heat Transfer (Solutions).pdf', pages: 9, mb: 0.4 },
    { competition: 'SPhO', type: 'Handout', topic: 'Waves & Optics', file: 'spho-resources/Handouts/13. SPhO Waves & Optics.pdf', pages: 32, mb: 1.8 },
    { competition: 'SPhO', type: 'Handout', topic: 'Special Relativity', file: 'spho-resources/Handouts/14. SPhO Special Relativity.pdf', pages: 24, mb: 0.8 },
    { competition: 'SPhO', type: 'Solution', topic: 'Special Relativity', file: 'spho-resources/Solutions/14. SPhO Special Relativity (Solutions).pdf', pages: 34, mb: 1.0 },
    { competition: 'SPhO', type: 'Handout', topic: 'Quantum & Nuclear Physics', file: 'spho-resources/Handouts/15. SPhO Quantum & Nuclear Physics.pdf', pages: 17, mb: 2.3 },
    { competition: 'SPhO', type: 'Past Exams', topic: '2025 Questions', file: 'spho-resources/Past Exams/SPhO 2025 Questions (Unofficial).pdf', pages: 7, mb: 2.4, about: 'Unofficial 2025 paper, made by FIZIKA with students who sat it.' },
    { competition: 'SPhO', type: 'Past Exams', topic: '2025 Solutions', file: 'spho-resources/Past Exams/SPhO 2025 Solutions (Unofficial).pdf', pages: 19, mb: 4.0, about: 'Unofficial solutions to the 2025 paper, made by FIZIKA. Includes the questions.' },
    { competition: 'SPhO', type: 'Past Exams', topic: 'Past papers', url: 'https://phoxiv.org/olympiads/spho', note: 'On phoXiv', about: 'Past papers, hosted by phoXiv.' },
];

// What each topic is about, keyed by 'COMPETITION Topic'.
//   about    the description under a handout's title
//   covers   section headings from the handout; search looks through these
//   also     extra words people might search for, never shown

window.FIZIKA_TOPICS = {
    'SJPO Mechanics I': {
        about: 'Kinematics, projectile motion, relative motion, and forces from pulleys to friction and drag.',
        covers: ["1D Kinematics", "Physical Quantities", "SUVAT Equations", "Graphical Interpretations", "2D Kinematics: Projectile Motion", "Kinematic Equations For Each Direction", "Parameters Of Projectile Motion", "Relative Motion", "Dynamics Part 1", "Using N2L", "Pulley Problems", "Apparent Weight", "Friction", "Drag & Fluid Resistance", "Spring Force & Spring Combinations"],
        also: '',
    },
    'SJPO Mechanics II': {
        about: 'Work, energy and power, momentum, collisions and centre of mass.',
        covers: ["Work, Energy & Power", "Work Done By A Force", "Types Of Energy", "Conservation Of Energy", "Work-Energy Theorem", "Power", "Impulse, Momentum & Collisions", "Momentum & Impulse", "Impulse-Momentum Theorem", "Conservation Of Momentum", "Types Of Collisions", "Coefficient Of Restitution", "2D Collisions", "Centre Of Mass", "Calculating Centre Of Mass", "Using Centre Of Mass"],
        also: 'center of mass com',
    },
    'SJPO Mechanics III': {
        about: 'Circular motion and gravitation, including satellites, escape velocity and binary stars.',
        covers: ["Circular Motion", "Angular Quantities", "Radial & Tangential Components", "Kinematics Of Uniform Circular Motion", "Kinematics Of Non-Uniform Circular Motion", "Dynamics Of Circular Motion", "Gravitation", "Force, Field, Potential & Potential Energy", "Gravitational Field Inside A Spherical Mass", "Satellites In Circular Orbit", "Escape Velocity", "Binary Star Systems"],
        also: 'orbits',
    },
    'SJPO Mechanics IV': {
        about: 'Rotation, torque and angular momentum, then simple harmonic motion.',
        covers: ["Rotational Mechanics", "Rotational Kinematics", "Moment Of Inertia", "Parallel Axis Theorem", "Torque", "N2L For Rotation", "Rolling", "Energy In Rotation", "Angular Momentum", "Simple Harmonic Motion", "Definitions and Terminology", "Oscillations with Force Analysis", "Energy", "Oscillations with Energy Analysis"],
        also: 'shm oscillation moi',
    },
    'SJPO E/M I': {
        about: 'Electric force, field and potential, Gauss’ law, dipoles and conductors.',
        covers: ["Electrostatics", "Electric Charge", "Electric Force & Field", "Electric Potential & Potential Energy", "Relationships Between Force, Field, Potential & Potential Energy", "Parallel Plates", "Electric Dipoles", "Electric Flux & Gauss’ Law", "Conductors", "Understanding Conductors using Gauss’s Law"],
        also: 'em electromagnetism electricity',
    },
    'SJPO E/M II': {
        about: 'DC circuits, Kirchhoff’s laws and capacitors, with tricks for effective resistance.',
        covers: ["DC Circuits", "Resistivity and Conductivity", "Ohm’s Law", "I-V Characteristics", "Electromotive Force (Emf)", "Power Dissipated by Circuit Elements", "Voltage and Current Divider Rules", "Kirchhoff’s Laws", "Capacitors", "Capacitor Combinations", "Parallel Plate Capacitors", "Energy", "Tricks For Calculating Reff", "Delta-Wye Transformations", "Equipotential Points and Symmetry", "Current Injection and Superposition", "Infinite Networks", "Negative Resistance"],
        also: 'em electromagnetism electricity resistors delta wye',
    },
    'SJPO E/M III': {
        about: 'Magnetic fields, the Lorentz force and Ampere’s law.',
        covers: ["Magnetism", "Magnetic Fields", "Lorentz Force", "Electric Fields and Magnetic Fields", "Magnetic Fields and Circular Motion", "Ampere’s Law"],
        also: 'em electromagnetism',
    },
    'SJPO E/M IV': {
        about: 'Electromagnetic induction, inductors, LC oscillations, AC circuits and transformers.',
        covers: ["Electromagnetic Induction", "Faraday’s Law", "Lenz’s Law", "Motional EMF", "Generators", "RLC Circuits", "Inductors", "Inductor Combinations", "Oscillations in LC Circuits", "AC Circuits", "Impedance", "The Transformer"],
        also: 'em electromagnetism',
    },
    'SJPO Thermodynamics': {
        about: 'Temperature and heat, ideal gases, kinetic theory, the first law and engines.',
        covers: ["Temperature and Heat", "Temperature", "Thermal Expansion", "Heat", "Heat Transfer", "Ideal Gases", "State Equation", "Kinetic Theory", "Heat Capacities", "First Law of Thermodynamics", "Thermodynamic Processes", "Engines and Refrigerators"],
        also: 'thermo',
    },
    'SPhO Math Preliminaries': {
        about: 'Limits, derivatives, series, integrals and differential equations, each applied to physics.',
        covers: ["Limits", "L’Hopital’s Rule", "Damped Harmonic Oscillator", "Falling with Drag", "Derivatives", "Implicit Differentiation", "Force and Potential Energy", "Maclaurin and Taylor Series", "Maclaurin Series", "Taylor Series", "Common Approximations", "Small Angle Pendulum", "Integrals", "Common Integrals", "Integration by Substitution", "Trigonometric Substitution", "Integration by Parts (IBP)", "Work Done", "Ordinary Differential Equations (ODEs)", "First-order ODEs", "Second-order ODEs", "RC Circuits", "Manipulating Differentials", "Applying A Differential", "Thermodynamics"],
        also: 'mathematics calculus differentiation',
    },
    'SPhO Kinematics': {
        about: 'Variable acceleration, projectiles, circular motion, polar coordinates and frames of reference.',
        covers: ["Kinematic Equations", "Velocity & Speed", "Acceleration", "Variable Acceleration", "Projectile Motion", "Circular Motion", "Polar Coordinates", "Projectile Envelope", "Frames of Reference", "Optimisation", "Change of Variables Trick", "Vector Formalism of Velocity and Acceleration in Polar Coordinates"],
        also: 'optimization',
    },
    'SPhO Dynamics': {
        about: 'Newton’s laws, momentum, collisions, energy and stability.',
        covers: ["Newton’s Laws of Motion", "Newton’s First Law", "Newton’s Second Law (N2L)", "Choice of System", "Newton’s Third Law", "Systems of Masses", "Centre of Mass (CM)", "CM of Isolated Systems", "Momentum and Impulse", "Conservation of Momentum (COM)", "Collisions", "Collisions in the CM Frame", "Work, Energy and Power", "Conservation of Energy (COE)", "Work Done", "Conservative Forces", "Energy With Multiple Particles", "Partial Derivatives, Forces, and Energy", "Stability Analysis", "Energy and Frames of Reference", "Extended Systems", "Pulley Problems", "Finding Total Energy from N2L", "Do External Forces Contribute to Potential Energy?", "Single vs Multiple Particle COE"],
        also: 'center of mass',
    },
    'SPhO Oscillations': {
        about: 'Simple harmonic motion, small oscillations, damping, driving and resonance.',
        covers: ["Simple Harmonic Motion", "Characteristic Equation", "Small Oscillations", "Energy in Oscillatory Systems", "Damped/Driven Harmonic Oscillators", "Solving the Damped Harmonic Oscillator", "Solving the Driven Harmonic Oscillator", "Resonance"],
        also: 'shm',
    },
    'SPhO Rotation': {
        about: 'Moment of inertia, torque, angular momentum, rolling and physical pendulums.',
        covers: ["Rotational Kinematics", "Rotational Analogues of the SUVAT Equations", "Rolling", "Instantaneous Centre of Rotation (ICOR)", "Moment of Inertia (MOI)", "Parallel Axis Theorem", "Perpendicular Axis Theorem", "Rotational Dynamics", "Torque and Angular Momentum", "Rotational Analogue of N2L (Euler’s Rotation Equation)", "Rotational Kinetic Energy, Work and Power", "Rotational Collisions", "Physical Pendulums", "Massive Pulleys", "Where Does Normal Force Act?", "Inextensibility Constraints", "More Methods of Calculating MOI"],
        also: 'rotational mechanics',
    },
    'SPhO Gravitation': {
        about: 'Orbits, Kepler’s laws, transfer orbits and the shell theorems.',
        covers: ["Gravitational Force and Gravitational Field", "Gravitational Potential Energy and Gravitational Potential", "Circular Orbits", "Period, Speed and Radius of Circular Orbits", "Energy of Circular Orbits", "Binary Star Systems", "Elliptical Orbits", "Ellipse Geometry", "Polar Equation of Elliptical Orbits", "Apsides of Elliptical Orbits", "Angular Momentum of Elliptical Orbits", "Energy of Elliptical Orbits", "Hohmann Transfer Orbit", "Kepler’s Laws", "Kepler’s First Law", "Kepler’s Second Law", "Kepler’s Third Law", "Gravitational Flux and Gauss’ Law", "Newton’s Shell Theorems", "Superposition and Negative Mass", "Deriving the Total Energy of an Elliptical Orbit", "A Discussion on Central Forces", "Laplace-Runge-Lenz Vector"],
        also: 'satellites',
    },
    'SPhO Electrostatics': {
        about: 'Fields and potentials, dipoles, Gauss’ law, conductors and the method of images.',
        covers: ["Electric Force and Electric Field", "Electric Potential Energy and Electric Potential", "Continuous Charge Distributions", "Building Up Layers", "Electric Dipoles", "Electric Field of a Dipole", "Electric Dipole Moment", "Potential Energy and Torque of an Electric Dipole", "Electric Flux and Gauss’ Law", "Spherical Symmetry", "Cylindrical Symmetry", "Planar Symmetry", "Charged Boundaries", "Conductors", "Properties of Conductors", "Grounding", "Method of Images"],
        also: 'em electricity',
    },
    'SPhO DC Circuits': {
        about: 'Kirchhoff’s laws, nodal and mesh analysis, and shortcuts for resistor networks.',
        covers: ["Current, Voltage and Resistance", "Resistivity and Conductivity", "Ohm’s Law", "I-V Characteristics", "Electromotive Force (Emf)", "Power Dissipated by Circuit Elements", "Maximum Power Transfer Theorem", "Circuit Analysis", "Voltage and Current Divider Rules", "Kirchhoff’s Laws", "Nodal Analysis", "Mesh Analysis", "Source Transformations", "Delta-Wye Transformations", "Equipotential Points and Symmetry", "Current Injection and Superposition", "Infinite Networks", "Negative Resistance"],
        also: 'electricity delta wye',
    },
    'SPhO Magnetism & Lorentz Force': {
        about: 'Biot-Savart and Ampere’s laws, magnetic dipoles, the Lorentz force and the Hall effect.',
        covers: ["Magnetic Fields", "The Biot-Savart Law", "Ampere’s Law and Gauss’s Law for Magnetism", "Magnetic Dipoles", "Magnetic Dipoles are like Electric Dipoles", "Magnetic Dipole Moment", "Torque and Potential Energy of a Magnetic Dipole", "Magnetic Forces", "Magnetic Force", "Lorentz Force", "Velocity Selectors", "The Hall Effect", "Conservation Laws", "Magnetic Monopoles", "Gilbert Dipoles"],
        also: 'em magnetostatics',
    },
    'SPhO Electromagnetic Induction': {
        about: 'Faraday’s and Lenz’s laws, self and mutual inductance, superconductors and eddy currents.',
        covers: ["Induced Emf", "What is Emf?", "Faraday’s and Lenz’s Law", "Induced Electric Fields", "Inductance", "Self-Inductance", "Energy in Inductors", "Mutual Inductance", "Superconductors", "Eddy Currents"],
        also: 'em',
    },
    'SPhO AC & RLC Circuits': {
        about: 'RC, RL, LC and RLC circuits, phasors, impedance and AC power.',
        covers: ["Circuit Elements", "Resistors, Capacitors and Inductors", "Voltage and Current Sources", "Switches", "First-order Circuits", "A Basic RC Circuit", "A Basic RL Circuit", "General Circuits with One Capacitor or Inductor", "Short and Long Term Behaviour", "General First-order Circuits", "Second-order Circuits", "A Basic LC Circuit", "Basic RLC Circuits", "General RLC Circuits", "AC Circuits", "Phasors", "Impedance and Ohm’s Law", "Root Mean Square Quantities", "Instantaneous and Average Power", "AC RLC Circuits"],
        also: 'alternating current rms',
    },
    'SPhO Ideal Gases & Thermodynamic Laws': {
        about: 'Kinetic theory, the first and second laws, entropy, heat engines and the Carnot cycle.',
        covers: ["Ideal Gases", "Macroscopic Properties: P,V,T", "Kinetic Theory of Gases", "Ideal Gas Law", "The First Law of Thermodynamics", "Internal Energy, Work Done, Heat, Enthalpy", "State Functions", "Relationship between cP and cV", "KE of Ideal Gases", "P-V Diagrams", "Common Processes: Isobaric, Isochoric, Isothermal, Adiabatic", "The Second Law of Thermodynamics", "Reversible vs Irreversible Processes", "Macroscopic Formulation of Entropy", "Heat Engines And Heat Pumps", "Efficiency and Coefficient of Performance (COP)", "Carnot Cycle", "Otto Cycle", "Dynamics Involving Ideal Gases", "Utilising Entropy", "Mean Free Path", "Effusion"],
        also: 'thermo thermodynamics',
    },
    'SPhO Heat Transfer': {
        about: 'Conduction, convection and radiation.',
        covers: ["Conduction", "Convection", "Radiation"],
        also: 'thermo thermodynamics',
    },
    'SPhO Waves & Optics': {
        about: 'Standing waves, interference, diffraction, lenses, the Doppler effect and polarisation.',
        covers: ["Waves", "The Wave Equation", "Initial and Boundary Conditions", "Standing Waves", "String Waves", "Energy and Intensity", "Physical Optics", "Interference", "Double-slit Diffraction", "Diffraction Gratings", "Single-Slit Diffraction", "Rayleigh Criterion", "Geometrical Optics", "Reflection and Refraction", "Total Internal Reflection", "Reflection off Spherical Surfaces", "Refraction through Spherical Surfaces", "Lenses", "Beats", "Phase and Group Velocity", "Doppler Effect", "Polarisation", "Thin-film Interference", "Variable Refractive Index"],
        also: 'polarization light',
    },
    'SPhO Special Relativity': {
        about: 'Time dilation, length contraction, Lorentz transformations and relativistic dynamics.',
        covers: ["Galilean Relativity", "The Standard Configuration", "Galilean Transformations", "Einstein’s Postulates", "The Principle of Relativity", "The Principle of Invariant Light Speed", "Significance of the Postulates", "The Fundamentals of Special Relativity", "The Invariant Interval", "Time Dilation", "Length Contraction", "Loss of Simultaneity", "Relativistic Kinematics", "Lorentz Transformations", "Relativistic Velocity Addition", "Causality", "Relativistic Doppler Effects", "Proper Acceleration", "Minkowski Diagrams", "Relativistic Dynamics", "Relativistic Mass", "Total Energy, Kinetic Energy & Rest Energy", "Relativistic Momentum", "Light Time", "Rapidity", "4-Vectors", "Relativistic Collisions"],
        also: 'sr',
    },
    'SPhO Quantum & Nuclear Physics': {
        about: 'The photoelectric effect, matter waves, the hydrogen atom, radioactive decay and nuclear reactions.',
        covers: ["Quantum", "Photoelectric Effect", "Matter Waves", "Excited Atoms", "Hydrogen Atom", "Spectra", "Heisenberg Uncertainty", "Radioactive Decay", "Decay Law", "Half-Life", "Decay ODE", "Secular Equilibrium", "Nuclear Reactions", "Mass Defect", "Strong Nuclear Force", "Q-Value", "Collisions", "Lorentz Transformation"],
        also: 'modern physics',
    },
};
