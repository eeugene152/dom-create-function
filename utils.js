// важно. асинхронность тут не нужна. эта вся ботва работает синхронно, 
// т.к. не зависит от внешних вводных, время исполнения которых может
// быть непредсказуемо



// вспомогательная функция для установки атрибутов
function setAttributes(element, properties) {
  // сразу проверяем, если пропертиз. если нет - валим
  if (!properties) return;

  // перебираем ключи объекта properties
  for (let key in properties) {
    if (key === 'className') {  // проверяем есть ли ключ == имени класса
      element.className = properties[key];
    // вычисляем onClick и проч, + имя функции. если да - вешаем событие
    } else if (key.startsWith('on') && typeof properties[key] === 'function') {
      const eventName = key.toLowerCase().substring(2); // обрезаем до 2 знака включительно
      element.addEventListener(eventName, properties[key]); // втыкаем измененный клик + передаем функцию
    } else {
      // для всех остальных устанавливаем атрибут стандартным dom js методом
      element.setAttribute(key, properties[key]);
    };
  };
};

// вспомогательная функция для содержимого контента и/или детей
function setContent(element, children) {
  children.forEach(child => {
    // проверяем - если ребенок текст или число
    if (typeof child === 'string' || typeof child === 'number') {
      // создаем Нод - текстовый
      element.appendChild(document.createTextNode(child))
      // все таки - если ребенок является 
    } else if (child instanceof HTMLElement) {
      element.appendChild(child);
      // кстати если есть уже готовый HTML элемент мы просто его вставляем внутрь тоже
    }
  })
}


/** единая функция создания элементов html с атрибутами и контентом
 * @param tag - имя тега или функции по созданию элемента
 * @param properties - объект атрибутов или параметров функции. (типа словарик как в питоне)
 * @param children - контент, который нужно установить
 * @returns {HTMLElement}
*/

// rest-оператор - все, что после properties - это children
export function create(tag, properties, ...children) {
  // проверяем что передается в tag. если функция(компонент), то
  // вызываем ее с остальными условиями
  if (typeof tag === 'function') {
    // внутрь передаем один общий объект. в него- используем spread-оператор
    // - распаковываем все properties и добавляем children
    return tag({...properties, children});
  };

  // если передается НЕ функция ваяем из него элемент документа
  const element = document.createElement(tag);
  // устанавливаем атрибуты из properties (фенкцию для этого пишем ниже)
  setAttributes(element, properties);
  // задаем контент. функцию тоже пишем ниже
  setContent(element, children);

  // возвращаем элемент
  return element;
};
