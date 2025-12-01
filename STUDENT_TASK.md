# Практичне завдання: Реалізація логіки сторінок додатку Notes

## 📋 Опис завдання

Вам необхідно реалізувати логіку для двох сторінок React Native додатку для управління нотатками:

1. **Головна сторінка (index.tsx)** - сторінка зі статистикою
2. **Сторінка налаштувань (settings.tsx)** - сторінка з налаштуваннями додатку

## 🎯 Мета завдання

Навчитися працювати з:

- React hooks (useState, useEffect)
- Convex для роботи з базою даних
- Обчисленням статистики на основі реальних даних
- Обробкою подій та взаємодією з користувачем
- TypeScript типізацією

## 📁 Структура проекту

```
note-react-native/
├── app/(tabs)/
│   ├── index.tsx          # Головна сторінка (ПОТРІБНО РЕАЛІЗУВАТИ)
│   ├── settings.tsx       # Налаштування (ПОТРІБНО РЕАЛІЗУВАТИ)
│   └── notes.tsx          # Сторінка нотаток (ГОТОВА, для прикладу)
├── convex/
│   └── notes.ts           # API для роботи з нотатками
├── types/
│   └── notes.ts           # Типи даних
└── hooks/
    └── useNotes.ts        # Кастомний хук (порожній)
```

## 📝 Завдання 1: Головна сторінка (index.tsx)

### Поточний стан

Сторінка відображає **статичні дані** (захардкоджені значення):

```typescript
const totalNotes = 12;
const completedNotes = 8;
const activeNotes = 4;
const completionRate = 67;
```

### Що потрібно зробити

#### 1.1 Підключити Convex для отримання даних

- Імпортувати необхідні хуки з `convex/react`
- Імпортувати API з `@/convex/_generated/api`
- Використати `useQuery` для отримання списку нотаток

**Підказка:**

```typescript
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const notes = useQuery(api.notes.getNotes) ?? [];
```

#### 1.2 Обчислити реальну статистику

Замінити статичні значення на динамічні обчислення:

- **totalNotes** - загальна кількість нотаток
- **completedNotes** - кількість виконаних нотаток (де `completed === true`)
- **activeNotes** - кількість активних нотаток (де `completed === false`)
- **completionRate** - відсоток виконаних нотаток (округлений до цілого числа)

**Формула для completionRate:**

```
completionRate = (completedNotes / totalNotes) * 100
```

**Важливо:** Обробити випадок, коли нотаток немає (totalNotes === 0), щоб уникнути ділення на нуль!

#### 1.3 Додати динамічну статистику "Сьогодні"

У розділі "Quick Stats" замінити статичне значення `{totalNotes}` на кількість нотаток, створених сьогодні.

**Підказка:** Використайте поле `createdAt` з типу `Note` та порівняйте з поточною датою.

### Критерії оцінювання (Завдання 1)

- ✅ Дані отримуються з Convex
- ✅ Статистика обчислюється динамічно
- ✅ Обробляється випадок відсутності нотаток
- ✅ Відсоток округлюється коректно
- ✅ Статистика "Сьогодні" працює правильно

---

## ⚙️ Завдання 2: Сторінка налаштувань (settings.tsx)

### Поточний стан

Функція `handleDeleteAll` порожня:

```typescript
const handleDeleteAll = () => {};
```

### Що потрібно зробити

#### 2.1 Реалізувати видалення всіх нотаток

**Крок 1:** Імпортувати необхідні залежності

```typescript
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Alert } from "react-native";
```

**Крок 2:** Створити мутацію для видалення

```typescript
const removeAllMutation = useMutation(api.notes.removeAll);
```

**Крок 3:** Реалізувати функцію `handleDeleteAll`

Функція повинна:

1. Показати діалог підтвердження (`Alert.alert`)
2. При підтвердженні - викликати мутацію `removeAllMutation`
3. Показати повідомлення про успішне видалення

**Приклад структури Alert:**

```typescript
Alert.alert("Заголовок", "Повідомлення", [
  { text: "Скасувати", style: "cancel" },
  {
    text: "Видалити",
    style: "destructive",
    onPress: () => {
      // Виконати видалення
    },
  },
]);
```

#### 2.2 Додати обробку помилок

Обгорнути виклик мутації в `try-catch` блок та показати повідомлення про помилку, якщо щось пішло не так.

### Критерії оцінювання (Завдання 2)

- ✅ Показується діалог підтвердження
- ✅ Нотатки видаляються після підтвердження
- ✅ Є обробка помилок
- ✅ Показуються відповідні повідомлення користувачу
- ✅ Кнопка "Скасувати" працює коректно

---

## 🎁 Додаткове завдання (необов'язково)

### Завдання 3: Створити кастомний хук useNotes

Створіть кастомний хук `useNotes` у файлі `hooks/useNotes.ts`, який інкапсулює всю логіку роботи з нотатками.

**Хук повинен повертати:**

```typescript
{
  notes: Note[],
  totalNotes: number,
  completedNotes: number,
  activeNotes: number,
  completionRate: number,
  todayNotes: number,
  addNote: (text: string) => void,
  removeNote: (id: Id<"notes">) => void,
  toggleNote: (id: Id<"notes">) => void,
  removeAll: () => void,
  isLoading: boolean
}
```

**Використання:**

```typescript
// У компоненті
const { totalNotes, completedNotes, activeNotes, completionRate } = useNotes();
```

### Критерії оцінювання (Завдання 3)

- ✅ Хук правильно типізований
- ✅ Вся логіка винесена з компонентів
- ✅ Хук можна використовувати в різних компонентах
- ✅ Є обробка стану завантаження

---

## 🛠 Технічні вимоги

### Використовувані технології

- **React Native** - фреймворк для мобільної розробки
- **Expo** - інструменти для React Native
- **TypeScript** - типізація
- **Convex** - backend-as-a-service для роботи з даними

### Доступні API методи (convex/notes.ts)

```typescript
// Отримання всіх нотаток
api.notes.getNotes;

// Додавання нотатки
api.notes.addNote({ text: string });

// Перемикання статусу
api.notes.toggleNote({ id: Id<"notes"> });

// Видалення нотатки
api.notes.removeNote({ id: Id<"notes"> });

// Видалення всіх нотаток
api.notes.removeAll();
```

### Тип даних Note

```typescript
type Note = {
  _id: Id<"notes">;
  text: string;
  completed: boolean;
  createdAt: number;
};
```

---

## 🚀 Як запустити проект

1. **Встановити залежності:**

   ```bash
   npm install
   ```

2. **Запустити Convex (у окремому терміналі):**

   ```bash
   npx convex dev
   ```

3. **Запустити додаток:**

   ```bash
   npx expo start
   ```

4. **Відкрити додаток:**
   - Натисніть `a` для Android емулятора
   - Натисніть `i` для iOS симулятора
   - Скануйте QR-код в Expo Go на реальному пристрої

---

## ✅ Чек-лист перед здачею

### Завдання 1 (index.tsx)

- [ ] Імпортовано `useQuery` та `api`
- [ ] Отримано список нотаток з Convex
- [ ] Обчислено `totalNotes`
- [ ] Обчислено `completedNotes`
- [ ] Обчислено `activeNotes`
- [ ] Обчислено `completionRate` з обробкою ділення на нуль
- [ ] Реалізовано підрахунок нотаток "Сьогодні"
- [ ] Код не містить помилок TypeScript
- [ ] Додаток коректно відображає статистику

### Завдання 2 (settings.tsx)

- [ ] Імпортовано `useMutation`, `api` та `Alert`
- [ ] Створено мутацію `removeAllMutation`
- [ ] Реалізовано діалог підтвердження
- [ ] Виконується видалення при підтвердженні
- [ ] Додано обробку помилок
- [ ] Показуються відповідні повідомлення
- [ ] Код не містить помилок TypeScript
- [ ] Функція працює коректно

### Додаткове завдання (useNotes.ts)

- [ ] Створено файл `hooks/useNotes.ts`
- [ ] Хук правильно типізований
- [ ] Вся логіка інкапсульована
- [ ] Хук використано в компонентах
- [ ] Код не містить помилок TypeScript

---

## 📚 Корисні ресурси

- [React Hooks документація](https://react.dev/reference/react)
- [Convex документація](https://docs.convex.dev/)
- [React Native Alert](https://reactnative.dev/docs/alert)
- [TypeScript документація](https://www.typescriptlang.org/docs/)
- [Expo документація](https://docs.expo.dev/)

---

## 💡 Підказки

### Як фільтрувати масив

```typescript
const completed = notes.filter((note) => note.completed);
const active = notes.filter((note) => !note.completed);
```

### Як обчислити відсоток

```typescript
const percentage =
  totalNotes > 0 ? Math.round((completedNotes / totalNotes) * 100) : 0;
```

### Як перевірити, чи нотатка створена сьогодні

```typescript
const today = new Date();
today.setHours(0, 0, 0, 0);
const todayTimestamp = today.getTime();

const todayNotes = notes.filter((note) => note.createdAt >= todayTimestamp);
```

### Як показати Alert

```typescript
Alert.alert("Підтвердження", "Ви впевнені?", [
  { text: "Ні", style: "cancel" },
  { text: "Так", onPress: () => console.log("Підтверджено") },
]);
```

---

## 🎓 Критерії оцінювання

| Критерій                           | Бали    |
| ---------------------------------- | ------- |
| Завдання 1: Динамічна статистика   | 40      |
| Завдання 2: Видалення всіх нотаток | 40      |
| Якість коду та типізація           | 10      |
| Додаткове завдання (useNotes)      | 10      |
| **Всього**                         | **100** |

---

## ❓ Питання для самоперевірки

1. Чому важливо обробляти випадок `totalNotes === 0` при обчисленні відсотка?
2. Яка різниця між `useQuery` та `useMutation` в Convex?
3. Чому використовується `Alert.alert` замість звичайного `alert()`?
4. Як працює оператор `??` (nullish coalescing) у виразі `useQuery(...) ?? []`?
5. Навіщо потрібні кастомні хуки?

---
