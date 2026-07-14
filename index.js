// создание элементов
import {create} from "./utils.js";
import { CardComponent, ButtonComponent } from "./f-components.js";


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

document.body.appendChild(myCard);

