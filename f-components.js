// создание элементов
import {create} from "./utils.js";

// создаем функцию компонент
// На вход принимает объект с properties и children внутри
export function CardComponent({title, children}) {
  return create(
    'div',
    { className: 'card' },
    create('h3', null, title), // вложенное создание заголовка
    ...children // передаем других детей
  );
};

// Мы вытаскиваем children, а ВСЕ ОСТАЛЬНЫЕ свойства (классы, клики) 
// автоматически собираем в объект properties с помощью оператора ...properties
export function ButtonComponent({children, ...properties}) {
  return create(
    'button',
    properties,  // Передаем очищенный объект со свойствами (className, onClick)
    ...children // Разворачиваем текст/детей кнопки
  )
}