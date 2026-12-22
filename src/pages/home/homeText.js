import { UNIVERSITY_NAME } from '../../config'

// Text shared by every Home page option, in both languages.
// Edit wording here once and all options update.
// `icon` is a name; each option decides how to draw it.
export const TEXT = {
  en: {
    hero: {
      eyebrow: `${UNIVERSITY_NAME} · High-Performance Computing`,
      title: 'Computing power for research, teaching and learning',
      subtitle:
        'The institute’s HPC cluster gives students, teachers and researchers access to large-scale computing: run simulations, train models and analyse data far beyond what a personal computer can do.',
      primary: 'Get started',
      secondary: 'Submit a job request',
    },
    facts: {
      title: 'What the cluster offers',
      items: [
        { icon: 'cpu', title: 'Intel Xeon Gold CPUs',  text: 'Many-core server processors for heavy numerical work and parallel jobs.' },
        { icon: 'gpu', title: 'NVIDIA GPUs',            text: 'Accelerators for deep learning, image processing and GPU-enabled codes.' },
        { icon: 'memory', title: 'High-memory nodes',      text: 'Large amounts of RAM for big datasets and memory-hungry applications.' },
        { icon: 'storage', title: 'Shared storage',         text: 'Space for your input data and results, reachable from every node.' },
      ],
    },
    research: {
      title: 'HPC in research',
      intro:
        'Problems that would take days or weeks on a laptop can often run in hours on the cluster. HPC is used across every discipline:',
      items: [
        { icon: 'simulation', title: 'Simulation & modelling',  text: 'Fluid dynamics, structural analysis, physics and climate models.' },
        { icon: 'ai', title: 'Artificial intelligence', text: 'Training and evaluating machine-learning and deep-learning models.' },
        { icon: 'data', title: 'Data analysis',           text: 'Processing large datasets, statistics and parameter studies.' },
        { icon: 'chemistry', title: 'Chemistry & materials',   text: 'Molecular dynamics and quantum chemistry calculations.' },
        { icon: 'life', title: 'Life sciences',           text: 'Bioinformatics, genomics and medical image analysis.' },
        { icon: 'engineering', title: 'Engineering',             text: 'Optimisation, signal processing and design exploration.' },
      ],
    },
    parallel: {
      title: 'Built for parallel computing',
      intro:
        'Instead of running one long calculation on one processor, the cluster splits the work across many cores, GPUs and nodes at the same time.',
      items: [
        { title: 'Multi-core',           text: 'Use all the cores of a node with threaded code (OpenMP, multi-threaded libraries).' },
        { title: 'Multi-node',           text: 'Spread one large job over several nodes with MPI.' },
        { title: 'GPU acceleration',     text: 'Offload heavy computations to NVIDIA GPUs (CUDA, PyTorch, TensorFlow…).' },
        { title: 'Many independent runs', text: 'Launch hundreds of runs with different parameters at once.' },
      ],
    },
    matlab: {
      badge: 'MATLAB',
      title: 'MATLAB on the cluster',
      intro:
        'MATLAB is integrated with the HPC. Keep working in the MATLAB you know and send the heavy computations to the cluster.',
      steps: [
        { title: 'Create your account', text: 'Create a MATLAB account with your academic email.' },
        { title: 'Get your licence',    text: 'Your academic account gives you a MATLAB licence.' },
        { title: 'Submit your tasks',   text: 'Send the tasks that need the HPC straight from MATLAB.' },
        { title: 'Get the results',     text: 'The results come back to your MATLAB session when the job ends.' },
      ],
      download: 'Download the MATLAB guide (PDF)',
    },
    start: {
      title: 'Getting started',
      intro: 'The cluster is open to students, teachers and researchers of the institute.',
      cards: [
        { icon: 'guide', title: 'Read the usage guide',  text: 'How to connect, run jobs and manage your files.', to: '/guide' },
        { icon: 'request', title: 'Request resources',     text: 'Describe your project and the resources it needs.', to: '/submit-job' },
      ],
    },
  },

  fr: {
    hero: {
      eyebrow: `${UNIVERSITY_NAME} · Calcul haute performance`,
      title: 'De la puissance de calcul pour la recherche et l’enseignement',
      subtitle:
        'Le cluster HPC de l’institut donne aux étudiants, enseignants et chercheurs accès au calcul à grande échelle : lancez des simulations, entraînez des modèles et analysez des données bien au-delà des capacités d’un ordinateur personnel.',
      primary: 'Commencer',
      secondary: 'Soumettre une demande',
    },
    facts: {
      title: 'Ce que propose le cluster',
      items: [
        { icon: 'cpu', title: 'Processeurs Intel Xeon Gold', text: 'Des processeurs serveur multicœurs pour le calcul numérique intensif et les jobs parallèles.' },
        { icon: 'gpu', title: 'GPU NVIDIA',                   text: 'Des accélérateurs pour l’apprentissage profond, le traitement d’images et les codes GPU.' },
        { icon: 'memory', title: 'Nœuds à grande mémoire',       text: 'Beaucoup de RAM pour les gros jeux de données et les applications gourmandes en mémoire.' },
        { icon: 'storage', title: 'Stockage partagé',             text: 'De l’espace pour vos données et résultats, accessible depuis tous les nœuds.' },
      ],
    },
    research: {
      title: 'Le HPC dans la recherche',
      intro:
        'Des calculs qui prendraient des jours ou des semaines sur un portable peuvent souvent tourner en quelques heures sur le cluster. Le HPC sert dans toutes les disciplines :',
      items: [
        { icon: 'simulation', title: 'Simulation et modélisation', text: 'Mécanique des fluides, calcul de structures, physique et modèles climatiques.' },
        { icon: 'ai', title: 'Intelligence artificielle',  text: 'Entraînement et évaluation de modèles d’apprentissage automatique et profond.' },
        { icon: 'data', title: 'Analyse de données',          text: 'Traitement de grands jeux de données, statistiques et études paramétriques.' },
        { icon: 'chemistry', title: 'Chimie et matériaux',         text: 'Dynamique moléculaire et calculs de chimie quantique.' },
        { icon: 'life', title: 'Sciences du vivant',          text: 'Bio-informatique, génomique et analyse d’images médicales.' },
        { icon: 'engineering', title: 'Ingénierie',                  text: 'Optimisation, traitement du signal et exploration de conceptions.' },
      ],
    },
    parallel: {
      title: 'Conçu pour le calcul parallèle',
      intro:
        'Au lieu d’exécuter un long calcul sur un seul processeur, le cluster répartit le travail sur de nombreux cœurs, GPU et nœuds en même temps.',
      items: [
        { title: 'Multicœur',                 text: 'Utilisez tous les cœurs d’un nœud avec du code multithread (OpenMP, bibliothèques multithread).' },
        { title: 'Multinœud',                 text: 'Répartissez un gros job sur plusieurs nœuds avec MPI.' },
        { title: 'Accélération GPU',          text: 'Déportez les calculs lourds sur les GPU NVIDIA (CUDA, PyTorch, TensorFlow…).' },
        { title: 'Nombreux calculs indépendants', text: 'Lancez des centaines d’exécutions avec des paramètres différents en même temps.' },
      ],
    },
    matlab: {
      badge: 'MATLAB',
      title: 'MATLAB sur le cluster',
      intro:
        'MATLAB est intégré au HPC. Continuez à travailler dans le MATLAB que vous connaissez et envoyez les calculs lourds au cluster.',
      steps: [
        { title: 'Créez votre compte',     text: 'Créez un compte MATLAB avec votre e-mail académique.' },
        { title: 'Obtenez votre licence',  text: 'Votre compte académique vous donne une licence MATLAB.' },
        { title: 'Soumettez vos tâches',   text: 'Envoyez les tâches qui ont besoin du HPC directement depuis MATLAB.' },
        { title: 'Récupérez les résultats', text: 'Les résultats reviennent dans votre session MATLAB à la fin du job.' },
      ],
      download: 'Télécharger le guide MATLAB (PDF)',
    },
    start: {
      title: 'Pour commencer',
      intro: 'Le cluster est ouvert aux étudiants, enseignants et chercheurs de l’institut.',
      cards: [
        { icon: 'guide', title: 'Lire le guide d’utilisation', text: 'Comment se connecter, lancer des jobs et gérer vos fichiers.', to: '/guide' },
        { icon: 'request', title: 'Demander des ressources',     text: 'Décrivez votre projet et les ressources dont il a besoin.', to: '/submit-job' },
      ],
    },
  },
}
