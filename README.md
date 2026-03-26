# Redux Editing

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-blue?logo=github)](https://madmaxim22.github.io/redux-editing/)

Учебный проект на React + Redux с CRUD-логикой для списка услуг: добавление, редактирование, удаление, сортировка и очистка списка с подтверждением в модальном окне.

## Возможности

- Добавление услуги (название + цена)
- Редактирование существующей услуги
- Удаление отдельной услуги
- Очистка всего списка
- Подтверждение опасных действий через модальное окно
- Сортировка списка по названию и цене (по возрастанию/убыванию)
- Сохранение данных и параметров UI (сортировка) в `localStorage`
- Валидация формы:
  - название обязательно и минимум 2 символа;
  - цена обязательна, должна быть числом и больше 0;
  - поддерживаются `.` и `,` как разделители дробной части.
- Автоматический сброс формы после сохранения, отмены или очистки списка

## Стек

- React 19
- Redux 5 + React Redux 9
- TypeScript
- Vite
- nanoid

## Быстрый старт

### 1) Установка зависимостей

```bash
npm install
```

### 2) Запуск в режиме разработки

```bash
npm run dev
```

### 3) Сборка проекта

```bash
npm run build
```

### 4) Предпросмотр production-сборки

```bash
npm run preview
```

## Скрипты

- `npm run dev` — запуск dev-сервера Vite
- `npm run build` — проверка TypeScript и сборка проекта
- `npm run lint` — запуск ESLint
- `npm run preview` — локальный просмотр production-сборки

## Структура проекта

```text
src/
  components/
    ConfirmModal.tsx     # модальное подтверждение удаления/очистки
    EditingForm.tsx      # форма добавления/редактирования
    EditingList.tsx      # список услуг и действия над элементами
  store/
    actions.ts           # action creators и типы actions
    formReducer.ts       # редьюсер состояния формы и валидации
    index.ts             # создание Redux store + persist в localStorage
    localStorage.ts      # загрузка/сохранение persisted state
    selectors.ts         # селекторы для данных и UI
    servicesReducer.ts   # редьюсер списка услуг
    uiReducer.ts         # редьюсер UI (модалка и сортировка)
    types.ts             # типы состояния и действий
  App.tsx
  main.tsx
```