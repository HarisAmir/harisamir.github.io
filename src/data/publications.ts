import type { Project, ProjectFigure } from './projects'

export interface Publication {
  id: string
  title: string
  venue: string
  year: number
  status: string
  authors: { name: string; highlight?: boolean }[]
  image: { src: string; large: string; width: number; height: number; alt: string; caption: string }
  figures?: ProjectFigure[]
  summary: string
  contributions: string[]
  links: { label: string; href: string; icon: 'paper' | 'arxiv' | 'project' | 'github' | 'dataset' | 'poster' }[]
  bibtex: string
}

// Source: https://mauk95.github.io/ReConText3D/ and its official implementation.
export const publications: Publication[] = [
  {
    id: 'recontext3d',
    title: 'ReConText3D: Replay-based Continual Text-to-3D Generation',
    venue: 'CVPR Findings 2026', year: 2026, status: 'Published',
    authors: [
      { name: 'Muhammad Ahmed Ullah Khan' },
      { name: 'Muhammad Haris Bin Amir', highlight: true },
      { name: 'Didier Stricker' },
      { name: 'Muhammad Zeshan Afzal' },
    ],
    image: {
      src: '/publications/recontext3d-1200.webp', large: '/publications/recontext3d-2400.webp',
      width: 3056, height: 1573,
      alt: 'ReConText3D overview: Toys4K-CL base and novel classes, and a comparison showing replay preserves horse generation while learning dogs, unlike naive fine-tuning.',
      caption: 'Toys4K-CL and continual text-to-3D generation: learning new concepts while retaining earlier ones.',
    },
    figures: [
      { src: '/publications/recontext3d-base-classes-1200.webp', large: '/publications/recontext3d-base-classes-2400.webp', alt: 'Base-class text-to-3D generations from TRELLIS and Shap-E: ground truth, base training, fine-tuning, L2-SP, and ReConText3D, showing a plane, chair, tractor, and rocking horse.', caption: 'Comparing retained generation quality across continual-learning methods on TRELLIS and Shap-E.' },
      { src: '/publications/recontext3d-novel-classes-1200.webp', large: '/publications/recontext3d-novel-classes-2400.webp', alt: 'Novel-class text-to-3D generations of a humanoid robot and a low-poly fox, comparing ground truth, fine-tuning, L2-SP, and ReConText3D on TRELLIS and Shap-E.', caption: 'Comparing newly learned concepts across fine-tuning, L2-SP, and ReConText3D.' },
    ],
    summary: 'A replay-based framework that helps text-to-3D models learn new categories without losing the ability to generate previously learned concepts.',
    contributions: [
      'Introduces continual text-to-3D generation and a model-agnostic replay framework.',
      'Selects a compact, diverse replay memory using text-embedding k-Center selection.',
      'Introduces Toys4K-CL, a benchmark with balanced and semantically diverse class-incremental splits.',
      'Reduces catastrophic forgetting across multiple generative backbones without changing their architecture.',
    ],
    links: [
      { label: 'Paper', href: 'https://arxiv.org/pdf/2604.13730', icon: 'paper' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2604.13730', icon: 'arxiv' },
      { label: 'Project', href: 'https://mauk95.github.io/ReConText3D/', icon: 'project' },
      { label: 'GitHub', href: 'https://github.com/mauk95/ReConText3D', icon: 'github' },
      { label: 'Poster', href: 'https://mauk95.github.io/ReConText3D/assets/poster.png', icon: 'poster' },
    ],
    bibtex: `@InProceedings{Khan_2026_CVPR,
  author = {Khan, Muhammad Ahmed Ullah and Bin Amir, Muhammad Haris and Stricker, Didier and Afzal, Muhammad Zeshan},
  title = {ReConText3D: Replay-based Continual Text-to-3D Generation},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings},
  month = {June},
  year = {2026},
  pages = {7893-7902}
}`,
  },
]

// Research submissions include comparisons and links to available preprints.
export const underReviewPublications: Project[] = [
  {
    slug: 'dls3d',
    status: 'Under review',
    publicationType: 'Master’s thesis',
    title: 'Efficient Vision Transformer-based Multi-View 3D Perception',
    tags: ['Computer Vision', 'Transformers', 'Optimization', '3D Perception'],
    summary: 'Selects **task-relevant transformer layers** to speed up 3D perception while **preserving prediction quality**.',
    highlights: [
      '**3D detection:** **19–22% lower latency** and **34–42% fewer active parameters** on NVIDIA GV100, with **comparable mAP scores**.',
      '**BEV segmentation:** **24% lower latency** and **27% fewer active parameters**, with **comparable mIoU**.',
    ],
    figures: [],
    links: [{ label: 'Paper', href: 'https://arxiv.org/abs/2612.03469', icon: 'paper' }],
    forthcoming: ['GitHub'],
    comparison: {
      baseline: '/projects/dls3d-baseline.mp4', ours: '/projects/dls3d-ours.mp4',
      baselinePoster: '/projects/dls3d-baseline.webp', oursPoster: '/projects/dls3d-ours.webp',
    },
  },
]
