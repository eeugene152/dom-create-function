// создание элементов
import {create} from "./utils.js";
import { CardComponent, ButtonComponent, TableComponent } from "./f-components.js";
import { initTable } from "./z-code.js";


//*** ПРОВЕРКА СОЗДАНИЕ ЭЛЕМНЕТОВ */
const myCard = create(
    CardComponent, 
    { title: 'Привет, я карточка!' }, 
    create(
      'p',
      { className: 'card-text' },
      'Это обычный текст внутри карточки. А ниже будет кнопка:'
    ),
    create(
      ButtonComponent,
      { className: 'button', onClick: () => alert('Кнопка работает!')},
      'Нажми меня!'
    )
);

// находим точку монтрирования и вставляем карточку туда (вместо вставки просто в body)
// document.body.appendChild(myCard);
document.getElementById('card-root').appendChild(myCard)

/** создаем табличку - чистым JS. данные: ***************/
const teamData = [
    { id: 1, name: 'Олег', role: 'Разработчик' },
    { id: 2, name: 'Анна', role: 'Дизайнер' },
    { id: 3, name: 'Иван', role: 'Тестировщик' }
];

const myTable = create(TableComponent, { data: teamData });
// находим точку монтрирования и вставляем табличку туда (вместо вставки просто в body)
// document.body.appendChild(myTable);
document.getElementById('table-pure-root').appendChild(myTable)

// Создаем таблицу по шаблону таблицы (обычный контейнер + шаблон строки)
const salesData = [
    { date: '2026-07-28', customer: 'ООО Вектор', seller: 'Олег', total: '15 000 ₽' },
    { date: '2026-07-27', customer: 'ИП Иванов', seller: 'Анна', total: '42 000 ₽' },
    { date: '2026-07-26', customer: 'АО Ромашка', seller: 'Иван', total: '8 500 ₽' }
];

// создаем таблицу
const tableTemplate = document.getElementById('table').content; // по id находим шаблон
const cloneTable = tableTemplate.cloneNode(true)
const finTable = cloneTable.firstElementChild;
// находим точку монтрирования и вставляем табличку туда (вместо вставки просто в body)
// document.body.appendChild(finTable)
document.getElementById('table-template-root').appendChild(finTable)


//Находим в уже вставленной таблице контейнер для строк
// ищем по data-атрибуту, который зашит в шаблоне: data-name="rows"
const rowsContainer = finTable.querySelector('[data-name="rows"]');
// Получаем доступ к самому шаблону строки в HTML
const rowTemplate = document.getElementById('row').content;
// пробегаем циклом по нашим данным
let counter = 0;
salesData.forEach(item => {
    // Клонируем шаблон строки - в памяти создается кусочек DocumentFragment
    if (counter == 0) {
        const cloneHeadRow = rowTemplate.cloneNode(true);
        const cellsHead = cloneHeadRow.querySelectorAll('[data-name]');
        cellsHead.forEach(cellHead => {
            const headName = cellHead.dataset.name;
            cellHead.textContent = headName;
        })
        rowsContainer.appendChild(cloneHeadRow);
    }
    const cloneRow = rowTemplate.cloneNode(true);
    // находим ВСЕ элементы-ячейки по атрибуту data-name
    const cells = cloneRow.querySelectorAll('[data-name]');
    // загоняем их в цикл 
    cells.forEach(cell => {
        // достаем имя атрибута (через спец - dataset) и сравниваем его с item
        const fieldname = cell.dataset.name;
        // используем динамический ключ - true/false
        if (item[fieldname] !== undefined) {
            cell.textContent = item[fieldname];
        }
    })
    counter++
    // Вставляем готовую живую строку в контейнер таблицы
    rowsContainer.appendChild(cloneRow);
});