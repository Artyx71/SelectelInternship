export interface MenuItem {
    id: number;
    name: string;
    value: number;
    selected: boolean;
}

export interface MenuSection {
    id: number;
    title: string;
    items: MenuItem[];
}

export const MENU_DATA: MenuSection[] = [
    {
        id: 1,
        title: 'Тип 1',
        items: [
            { id: 11, name: 'Item 1', value: 20, selected: false },
            { id: 12, name: 'Item 2', value: 30, selected: false },
            { id: 13, name: 'Item 3', value: 40, selected: true },
            { id: 14, name: 'Item 4', value: 50, selected: false }
        ]
    },
    {
        id: 2,
        title: 'Тип 2',
        items: [
            { id: 21, name: 'Item A', value: 15, selected: false },
            { id: 22, name: 'Item B', value: 25, selected: true },
            { id: 23, name: 'Item C', value: 35, selected: false }
        ]
    }
];
