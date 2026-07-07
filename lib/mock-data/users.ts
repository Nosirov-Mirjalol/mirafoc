// Professional color palette for users
export const USER_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#FFA07A', // Light Salmon
  '#98D8C8', // Mint
  '#F7DC6F', // Golden
  '#BB8FCE', // Purple
  '#85C1E2', // Sky Blue
  '#F8B88B', // Peach
  '#85C1E2', // Cyan
];

export interface MockUser {
  id: string;
  name: string;
  color: string;
  isEditing: boolean;
  editingElementId?: string;
}

export const MOCK_USERS: MockUser[] = [
  { id: '1', name: 'Mirjalol', color: USER_COLORS[0], isEditing: true, editingElementId: 'elem-1' },
  { id: '2', name: 'Alex', color: USER_COLORS[1], isEditing: false },
  { id: '3', name: 'Jordan', color: USER_COLORS[2], isEditing: true, editingElementId: 'elem-3' },
  { id: '4', name: 'Casey', color: USER_COLORS[3], isEditing: false },
  { id: '5', name: 'Taylor', color: USER_COLORS[4], isEditing: false },
  { id: '6', name: 'Morgan', color: USER_COLORS[5], isEditing: false },
  { id: '7', name: 'Riley', color: USER_COLORS[6], isEditing: false },
  { id: '8', name: 'Sam', color: USER_COLORS[7], isEditing: true, editingElementId: 'elem-2' },
  { id: '9', name: 'Charlie', color: USER_COLORS[8], isEditing: false },
  { id: '10', name: 'Dakota', color: USER_COLORS[9], isEditing: false },
];
