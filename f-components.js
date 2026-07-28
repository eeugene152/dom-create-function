// создание элементов
import {create} from "./utils.js";

// создаем функцию компонент
// На вход принимает объект с properties и children внутри
export function CardComponent({ title, children }) {
  return create(
    'div',
    { className: 'card' },
    create('h3', null, title), // вложенное создание заголовка
    ...children // передаем других детей
  );
};

// Мы вытаскиваем children, а ВСЕ ОСТАЛЬНЫЕ свойства (классы, клики) 
// автоматически собираем в объект properties с помощью оператора ...properties
export function ButtonComponent({ children, ...properties }) {
  return create(
    'button',
    properties,  // Передаем очищенный объект со свойствами (className, onClick)
    ...children // Разворачиваем текст/детей кнопки
  )
}

// Компонент одной строки таблицы
export function TableRow({ cells, isHeader = false }) {
  // Выбираем тег: для шапки 'th', для обычных строк 'td'
  const cellTag = isHeader ? 'th': 'td';
  // Превращаем массив строк/чисел в массив элементов th или td
  const htmlCells = cells.map(text => create(cellTag, null, text));
  return create('tr', null, ...htmlCells);
}

// Компонент самой таблицы
export function TableComponent({ data }) {
    // 1. Создаем шапку таблицы (первая строка)
    const headerRow = create(TableRow, { 
        cells: ['ID', 'Имя', 'Роль'], 
        isHeader: true 
    });

    // 2. Превращаем массив объектов в массив обычных строк <tr>
    const bodyRows = data.map(item => {
        return create(TableRow, { 
            cells: [item.id, item.name, item.role] 
        });
    });

    // 3. Собираем всё в единое дерево таблицы
    return create(
        'table', 
        { className: 'custom-table' }, 
        create('tbody', null, headerRow, ...bodyRows)
    );
}
