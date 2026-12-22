# Игры разума (JS)

[![hexlet-check](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-44/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-44/actions)

Brain Games — набор из пяти математических игр для терминала. В каждой игре нужно правильно ответить на три вопроса подряд. При ошибке игра показывает правильный ответ и завершается.

Учебный проект Хекслета: https://ru.hexlet.io/programs/fullstack-javascript


## Стек

- JavaScript

## Установка

Для установки и проверки проекта нужны Node.js версии 20.19 или новее в ветке 20.x, либо 22.12 и новее, а также npm и Make.

```bash
git clone https://github.com/hosthappvpn999-cmyk/fullstack-javascript-project-44.git
cd fullstack-javascript-project-44
make install
npm link
```

## Использование

После установки выберите игру в терминале.

```bash
brain-even
brain-calc
brain-gcd
brain-progression
brain-prime
```

- `brain-even` — проверка чётности числа, ответы `yes` или `no`.
- `brain-calc` — вычисление арифметического выражения.
- `brain-gcd` — поиск наибольшего общего делителя двух чисел.
- `brain-progression` — поиск пропущенного числа в арифметической прогрессии.
- `brain-prime` — проверка числа на простоту, ответы `yes` или `no`.

Для проверки оформления и качества кода используйте `make lint`.

## Демонстрации

- Проверка на чётность — [asciinema](https://asciinema.org/a/9vbcfco9t2zeRtJI) · [запись терминала](demos/brain-even.cast)
- Калькулятор — [asciinema](https://asciinema.org/a/WmTdr5KqTLiK6EsA) · [запись терминала](demos/brain-calc.cast)
- Наибольший общий делитель — [asciinema](https://asciinema.org/a/1Cbw7r3cH8MHUJDm) · [запись терминала](demos/brain-gcd.cast)
- Арифметическая прогрессия — [asciinema](https://asciinema.org/a/5umHasMOf4T8f0Ed) · [запись терминала](demos/brain-progression.cast)
- Проверка простого числа — [asciinema](https://asciinema.org/a/XoFLAsxUSsCMh23G) · [запись терминала](demos/brain-prime.cast)

Ссылки на asciinema доступны в течение семи дней. Записи в репозитории можно воспроизвести и позже, например командой `asciinema play demos/brain-even.cast`.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

После отправки проекта на проверку тесты запускаются при каждом коммите. За запуск отвечает файл `.github/workflows/hexlet-check.yml`.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
