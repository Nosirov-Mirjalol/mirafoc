import { MOCK_USERS, USER_COLORS } from './users';

export type ElementType = 'text' | 'code' | 'rectangle' | 'circle';

export interface BoardElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  createdBy: string; // user ID
  color: string;
  rotation?: number;
  zIndex?: number;
}

export const MOCK_ELEMENTS: BoardElement[] = [
  {
    id: 'elem-1',
    type: 'text',
    x: 100,
    y: 100,
    width: 300,
    height: 100,
    content: 'Welcome to Focuro Board',
    createdBy: '1',
    color: USER_COLORS[0],
  },
  {
    id: 'elem-2',
    type: 'code',
    x: 500,
    y: 150,
    width: 500,
    height: 250,
    content: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result); // 55`,
    createdBy: '8',
    color: USER_COLORS[7],
  },
  {
    id: 'elem-3',
    type: 'text',
    x: 200,
    y: 400,
    width: 250,
    height: 80,
    content: 'Collaborative Design at Scale',
    createdBy: '3',
    color: USER_COLORS[2],
  },
  {
    id: 'elem-4',
    type: 'rectangle',
    x: 1100,
    y: 100,
    width: 200,
    height: 150,
    content: 'Strategic Planning',
    createdBy: '5',
    color: USER_COLORS[4],
  },
  {
    id: 'elem-5',
    type: 'circle',
    x: 1150,
    y: 400,
    width: 120,
    height: 120,
    content: 'Innovation Hub',
    createdBy: '6',
    color: USER_COLORS[5],
  },
  {
    id: 'elem-6',
    type: 'code',
    x: 200,
    y: 600,
    width: 450,
    height: 200,
    content: `// React Component Example
const Board = () => {
  const [elements, setElements] = useState([]);
  
  return <Canvas elements={elements} />;
};`,
    createdBy: '2',
    color: USER_COLORS[1],
  },
  {
    id: 'elem-7',
    type: 'text',
    x: 750,
    y: 550,
    width: 280,
    height: 90,
    content: 'Infinite Canvas for Creative Teams',
    createdBy: '9',
    color: USER_COLORS[8],
  },
  {
    id: 'elem-8',
    type: 'rectangle',
    x: 1200,
    y: 600,
    width: 180,
    height: 160,
    content: 'Design System',
    createdBy: '4',
    color: USER_COLORS[3],
  },
];
