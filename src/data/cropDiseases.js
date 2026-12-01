export const CROP_OPTIONS = [
  'Tomato',
  'Potato',
  'Corn (Maize)',
  'Apple',
  'Rice',
  'Pepper Bell',
  'Grape',
];

export const AI_MODELS = [
  {
    id: 'efficientnet-b4',
    name: 'EfficientNet-B4 (CNN)',
    accuracy: '98.4%',
    f1: '0.981',
    latency: '142 ms',
    params: '19.3M',
  },
  {
    id: 'resnet50',
    name: 'ResNet-50',
    accuracy: '97.1%',
    f1: '0.968',
    latency: '118 ms',
    params: '25.6M',
  },
  {
    id: 'mobilenetv3',
    name: 'MobileNetV3-Large',
    accuracy: '95.8%',
    f1: '0.954',
    latency: '64 ms',
    params: '5.4M',
  },
];

export const DISEASE_DATABASE = {
  'late-blight': {
    id: 'late-blight',
    disease: 'Late Blight',
    pathogen: 'Phytophthora infestans',
    status: 'Infected',
    severity: 'High',
    confidence: 96.7,
    crop: 'Tomato',
    image: '/images/leaf-late-blight.jpg',
    symptoms:
      'Dark brown water-soaked spots on leaves with pale green halos and white fungal growth underneath in humid weather.',
    treatment:
      'Apply copper-based or mancozeb fungicide immediately, remove severely infected foliage, and avoid overhead irrigation.',
    prevention: [
      'Use disease resistant seeds and certified transplants',
      'Avoid over-watering and evening overhead sprinklers',
      'Keep farm clean and destroy infected crop residue',
    ],
    topPredictions: [
      { label: 'Tomato — Late Blight', prob: 96.7 },
      { label: 'Tomato — Early Blight', prob: 2.4 },
      { label: 'Tomato — Septoria Leaf Spot', prob: 0.9 },
    ],
  },
  healthy: {
    id: 'healthy',
    disease: 'Healthy Leaf',
    pathogen: 'None detected',
    status: 'Healthy',
    severity: 'None',
    confidence: 99.1,
    crop: 'Tomato',
    image: '/images/leaf-healthy.jpg',
    symptoms:
      'Uniform chlorophyll coloration, crisp leaf venation, and no necrotic lesions, chlorosis, or fungal spores observed.',
    treatment:
      'No chemical treatment needed. Maintain balanced NPK fertilization and regular morning drip irrigation.',
    prevention: [
      'Use disease resistant seeds',
      'Avoid over-watering',
      'Keep farm clean',
    ],
    topPredictions: [
      { label: 'Tomato — Healthy', prob: 99.1 },
      { label: 'Tomato — Bacterial Spot', prob: 0.6 },
      { label: 'Tomato — Early Blight', prob: 0.3 },
    ],
  },
  'early-blight': {
    id: 'early-blight',
    disease: 'Early Blight',
    pathogen: 'Alternaria solani',
    status: 'Infected',
    severity: 'Moderate',
    confidence: 94.2,
    crop: 'Potato',
    image: '/images/leaf-late-blight.jpg',
    symptoms:
      'Concentric dark brown target-board rings on older lower leaves surrounded by yellow chlorotic margins.',
    treatment:
      'Prune lower affected leaves, apply chlorothalonil or azoxystrobin fungicide, and mulch soil to prevent spore splash.',
    prevention: [
      'Rotate crops every 2–3 seasons away from Solanaceae',
      'Avoid over-watering and ensure good airflow',
      'Keep farm clean and sanitize pruning tools',
    ],
    topPredictions: [
      { label: 'Potato — Early Blight', prob: 94.2 },
      { label: 'Potato — Late Blight', prob: 4.1 },
      { label: 'Potato — Healthy', prob: 1.7 },
    ],
  },
  'leaf-spot': {
    id: 'leaf-spot',
    disease: 'Leaf Spot',
    pathogen: 'Septoria lycopersici',
    status: 'Infected',
    severity: 'Moderate',
    confidence: 92.8,
    crop: 'Corn (Maize)',
    image: '/images/leaf-late-blight.jpg',
    symptoms:
      'Small circular gray-tan spots with dark brown borders scattered across mature foliage.',
    treatment:
      'Apply targeted bio-fungicide or potassium bicarbonate spray and increase spacing between rows for airflow.',
    prevention: [
      'Use disease resistant seeds',
      'Avoid over-watering',
      'Keep farm clean',
    ],
    topPredictions: [
      { label: 'Corn — Gray Leaf Spot', prob: 92.8 },
      { label: 'Corn — Northern Leaf Blight', prob: 5.1 },
      { label: 'Corn — Healthy', prob: 2.1 },
    ],
  },
};

export const SAMPLE_PRESETS = [
  {
    key: 'late-blight',
    label: 'Late Blight Sample',
    crop: 'Tomato',
    image: '/images/leaf-late-blight.jpg',
  },
  {
    key: 'healthy',
    label: 'Healthy Leaf Sample',
    crop: 'Tomato',
    image: '/images/leaf-healthy.jpg',
  },
  {
    key: 'early-blight',
    label: 'Early Blight Sample',
    crop: 'Potato',
    image: '/images/leaf-late-blight.jpg',
  },
];

export const INITIAL_HISTORY = [
  {
    id: 'scan-1',
    disease: 'Healthy Leaf',
    diseaseKey: 'healthy',
    crop: 'Tomato',
    date: 'Apr 28, 2025',
    status: 'Healthy',
    confidence: 99.1,
    image: '/images/leaf-healthy.jpg',
  },
  {
    id: 'scan-2',
    disease: 'Early Blight',
    diseaseKey: 'early-blight',
    crop: 'Potato',
    date: 'Apr 20, 2025',
    status: 'Infected',
    confidence: 94.2,
    image: '/images/leaf-late-blight.jpg',
  },
  {
    id: 'scan-3',
    disease: 'Leaf Spot',
    diseaseKey: 'leaf-spot',
    crop: 'Corn (Maize)',
    date: 'Apr 15, 2025',
    status: 'Infected',
    confidence: 92.8,
    image: '/images/leaf-late-blight.jpg',
  },
];
