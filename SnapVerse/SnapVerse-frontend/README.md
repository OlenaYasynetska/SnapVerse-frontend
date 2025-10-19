# SnapVerse Frontend

Современное веб-приложение для обмена фотографиями и общения, созданное на React с TypeScript. Проект реализует клиентскую часть для SnapVerse - платформы в стиле Instagram с мессенджером и системой лайков.

## 🚀 Технологический стек

- **React 18** - Основной фреймворк для UI
- **TypeScript** - Строгая типизация для надежности кода  
- **CSS3** - Стилизация с responsive дизайном
- **React Router** - Клиентская маршрутизация
- **ES6+** - Современный JavaScript

## 📁 Структура проекта

```
SnapVerse-frontend/
├── public/                     # Статичные файлы
│   └── index.html
├── src/
│   ├── components/            # Переиспользуемые компоненты
│   │   └── Sidebar/          # Боковая навигация
│   │       ├── Sidebar.tsx
│   │       └── Sidebar.css
│   ├── pages/                # Страницы приложения
│   │   ├── Main/            # Главная страница
│   │   ├── Profile/         # Профиль пользователя
│   │   ├── Messages/        # Чат и сообщения
│   │   ├── Login/           # Авторизация
│   │   ├── Signup/          # Регистрация
│   │   ├── Interest/        # Интересное
│   │   ├── AddPost/         # Создание поста
│   │   ├── EditPost/        # Редактирование поста
│   │   ├── EditProfile/     # Редактирование профиля
│   │   ├── Reset/           # Сброс пароля
│   │   └── NotFound/        # 404 страница
│   ├── services/            # API сервисы
│   │   ├── api.ts          # Базовый API клиент
│   │   ├── authService.ts  # Сервис авторизации
│   │   ├── userService.ts  # Сервис пользователей
│   │   ├── postService.ts  # Сервис постов
│   │   ├── commentService.ts # Сервис комментариев
│   │   └── index.ts        # Экспорт всех сервисов
│   ├── types/               # TypeScript типы
│   │   ├── index.ts        # Основные типы
│   │   ├── api.ts          # API типы
│   │   ├── components.ts   # Типы компонентов
│   │   ├── hooks.ts        # Типы хуков
│   │   ├── context.ts      # Типы контекстов
│   │   └── routing.ts      # Типы роутинга
│   ├── config/             # Конфигурация
│   │   └── api.ts          # Настройки API
│   ├── App.tsx              # Основной компонент
│   ├── App.css              # Глобальные стили
│   ├── index.tsx            # Точка входа
│   └── index.css            # Базовые стили
├── package.json             # Зависимости и скрипты
├── tsconfig.json           # Конфигурация TypeScript
└── README.md              # Документация
```

## ✨ Основные возможности

### 🎨 UI/UX Features
- ✅ **Адаптивный дизайн** - полная поддержка мобильных устройств
- ✅ **Левая боковая навигация** - фиксированная панель управления
- ✅ **Современные карточки постов** - с анимациями hover эффектами
- ✅ **Мессенджер** - полнофункциональный чат с реальным временем
- ✅ **Профили пользователей** - с сеткой постов в Instagram стиле
- ✅ **Темная/светлая тема** - автоматическое определение системной темы

### 🛠️ Функциональность
- **Лента публикаций** - двухколоночная сетка с пагинацией
- **Профильные страницы** - с grid постов 3x3
- **Система сообщений** - список чатов + активный диалог  
- **Авторизация** - регистрация и вход в систему
- **Загрузка медиа** - создания и редактирование постов
- **Уведомления** - real-time уведомления от сервера

## 🔧 Установка и запуск

### Предварительные условия
- Node.js v16+
- npm или yarn

### Установка зависимостей
```bash
# В папке SnapVerse-frontend
npm install

# Или с yarn
yarn install
```

### Запуск в режиме разработки  
```bash
npm start
# Открыть http://localhost:3000
```

### Сборка для продакшена
```bash
npm run build
# Создает папку build/ с оптимизированными файлами
```

## 📱 Страницы приложения

### Главная (`/`)
- **Main Page** - основная лента с постами пользователей
- Несколько колонок постов в гриде с интерактивными карточками
- Показ свежих публикаций пользователей

### Профиль (`/profile`)  
- **Profile Page** - персональная страница пользователя
- Сетка постов 3×3 в стиле Instagram
- Базовые статистики и просмотры

### Сообщения (`/messages`)
- **Messages Page** - мессенджер с контактами
- Левая панель списка чатов  
- Правая часть для активного диалога

### Авторизация
- **Login** (`/login`) - форма входа в систему
- **Signup** (`/signup`) - регистрация новых пользователей
- **Reset** (`/reset`) - сброс пароля

### Операции с постами
- **Add Post** и **Edit Post** - создание/изменение контента
- **Interest** - рекомендуемый контент
- **Edit Profile** - управление профилем
- **404 Not Found** - обработка неверных URL

## 🎨 Дизайн-система

### Цветовая палитра
- **Primary**: #007bff (ярко синий)
- **Secondary**: серые оттенки (#555, #a55a33) 
- **Accent**: фиолетовые тона (#dc69b5)
- **Background**: светлый (#ffffff)

### Типографика
- **Headings**: Open Sans, system-ui
- **Body**: Roboto, system-ui
- **Sizes**: 14px, 16px, 18px для different уровней

### Breakpoints
```css
/* Responsive override */
@media (max-width: 768px) { /* Mobile */ }
@media (min-width: 769px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
```

## 📦 Зависимости

### Основные библиотеки
- `react` ^18.2.0 - Основной фреймворк
- `react-dom` ^18.2.0 - React для браузера  
- `typescript` ^5.9 - Система типов

### Dev зависимости
- `@types/react` - TypeScript типы для React
- `@types/node` - Node.js типы
- `create-react-app` scripts

## 🚀 Deployment

### Строительные команды  
```bash
npm run build     # Сборка для production
npm start         # Development server
npm test          # Запуск тестов (в будущем)
```

### Переменные окружения  
```bash
# В .env (для продакшена)
REACT_APP_API_URL=http://localhost:5000/api
NODE_ENV=production
PUBLIC_URL=domain.com
```

## 🏗️ Архитектура

### Компонентная структура  
- **Pages/** - каждая страница полностью изолирована
- **Sidebar** - повторное использование во всех роутах  
- **TypeScript типизация** - полная type-safety для API
- **Стрелочные функции** - современный React 18

### State Management
- Встроенные React хуки (`useState`, `useEffect`)
- В будущем: Redux Toolkit для complex state

## 📡 API Сервисы

### 🔐 AuthService - Авторизация

```typescript
import { authService } from './services';

// Вход в систему
await authService.login({ email, password });

// Регистрация
await authService.register({ username, email, password, confirmPassword });

// Выход
await authService.logout();

// Обновление токена
await authService.refreshToken();

// Восстановление пароля
await authService.forgotPassword(email);

// Сброс пароля
await authService.resetPassword(token, password);

// Проверка авторизации
const isAuth = authService.isAuthenticated();

// Получение текущего пользователя
const user = authService.getCurrentUser();
```

### 👤 UserService - Пользователи

```typescript
import { userService } from './services';

// Получение профиля
const profile = await userService.getProfile(userId);

// Обновление профиля
await userService.updateProfile({ username, bio, avatar });

// Загрузка аватара
await userService.uploadAvatar(file, onProgress);

// Подписки
await userService.followUser(userId);
await userService.unfollowUser(userId);

// Получение подписчиков/подписок
const followers = await userService.getFollowers(userId, page, limit);
const following = await userService.getFollowing(userId, page, limit);

// Поиск пользователей
const users = await userService.searchUsers(query, page, limit);

// Блокировка и жалобы
await userService.blockUser(userId);
await userService.reportUser(userId, reason, description);
```

### 📝 PostService - Посты

```typescript
import { postService } from './services';

// Получение постов
const posts = await postService.getPosts(page, limit);

// Создание поста с изображениями
await postService.createPost({ content, images }, onProgress);

// Редактирование поста
await postService.updatePost(postId, { content, images }, onProgress);

// Удаление поста
await postService.deletePost(postId);

// Лайки
await postService.likePost(postId);
await postService.unlikePost(postId);

// Лента и исследование
const feed = await postService.getFeed(page, limit);
const trending = await postService.getTrendingPosts(page, limit);
const explore = await postService.getExplorePosts(page, limit);

// Поиск постов
const searchResults = await postService.searchPosts(query, page, limit);

// Сохранение и шаринг
await postService.savePost(postId);
await postService.sharePost(postId, 'facebook');
```

### 💬 CommentService - Комментарии

```typescript
import { commentService } from './services';

// Получение комментариев
const comments = await commentService.getComments(postId, page, limit);

// Создание комментария
await commentService.createComment({ content, postId });

// Редактирование комментария
await commentService.updateComment(commentId, content);

// Удаление комментария
await commentService.deleteComment(commentId);

// Лайки комментариев
await commentService.likeComment(commentId);
await commentService.unlikeComment(commentId);

// Ответы на комментарии
await commentService.replyToComment(commentId, content);
const replies = await commentService.getCommentReplies(commentId, page, limit);

// Жалобы
await commentService.reportComment(commentId, reason, description);
```

## 🎯 TypeScript Типы

### Основные типы

```typescript
import { User, Post, Comment, Message, Chat, Notification } from './types';

// Пользователь
interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  followers?: string[];
  following?: string[];
}

// Пост
interface Post {
  id: string;
  content: string;
  images?: string[];
  author: User;
  likes: string[];
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

// Комментарий
interface Comment {
  id: string;
  content: string;
  author: User;
  post: string;
  createdAt: string;
  updatedAt: string;
}
```

### API типы

```typescript
import { ApiResponse, AuthResponse, PaginatedResponse } from './types';

// Базовый ответ API
interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message?: string;
  data?: T;
}

// Ответ авторизации
interface AuthResponse extends ApiResponse {
  token?: string;
  user?: User;
}

// Пагинированный ответ
interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
```

## ⚙️ Конфигурация API

### Настройки окружения

```typescript
// config/api.ts
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  TIMEOUT: 10000,
  UPLOAD: {
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
    MAX_FILES_PER_UPLOAD: 10,
  },
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 20,
    MAX_LIMIT: 100,
  },
};
```

### Переменные окружения

```bash
# .env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

## 🔄 Использование сервисов

### Инициализация

```typescript
import { initializeServices, services } from './services';

// Инициализация всех сервисов
initializeServices();

// Использование
const { auth, user, post, comment } = services;
```

### Обработка ошибок

```typescript
try {
  await authService.login({ email, password });
} catch (error) {
  if (error.status === 401) {
    // Неверные данные для входа
  } else if (error.status === 0) {
    // Ошибка сети
  } else {
    // Другие ошибки
  }
}
```

### Загрузка файлов

```typescript
// Загрузка с прогрессом
await postService.createPost(
  { content, images },
  (progress) => {
    console.log(`Upload progress: ${progress}%`);
  }
);
```

## 🔌 Backend интеграция

### API endpoints
- `/api/auth/login` - авторизация
- `/api/posts/` - работа с постами
- `/api/messages/` - чат и сообщения
- `/api/user/profile` - управление профилем

### HTTP клиент  
- Axios с interceptors для токенов
- Автоматическая обработка ошибок
- Upload изображений с прогрессом
- JWT токены для авторизации

## 🤝 Contributing

1. Склонировать репозиторий `git clone`
2. Установить зависимости `npm install`  
3. Создать feature branch
4. Сделать изменения в коде
5. Проверить сборку `npm run build` 
6. Создать Pull Request

## 📋 TODO список

- ✅ Базовая структура React с Backend
- ✅ Страницы согласно дизайну  
- ✅ TypeScript типы для всех компонентов
- ✅ API сервисы для backend интеграции
- ✅ Конфигурация и обработка ошибок
- ◦ Настройка роутинга с React Router
- ◦ WebSocket для real-time сообщений
- ◦ Оптимизация performance
- ◦ Unit/мокумрующие тесты 

## 📝 Лицензия

MIT © [АВТОР_ПРОЕКТА] 2024
