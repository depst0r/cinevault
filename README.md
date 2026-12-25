# 🎬 CineVault

**Личная кинотека с поиском, фильтрами и списками «Хочу посмотреть / Просмотрено».**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## ✨ Что это

**CineVault** — веб-приложение для поиска сериалов и управления личной коллекцией просмотров.  
Пользователь может искать шоу, фильтровать по жанрам, открывать подробную карточку и сохранять сериалы в списки «Хочу посмотреть» или «Просмотрено».

Проект демонстрирует современный стек **Next.js App Router + TypeScript + Supabase** и подходит как пет-проект для портфолио.

---

## 🚀 Функционал

- 🔍 **Поиск с debounce** — запросы к API отправляются только после паузы в вводе.
- 🎭 **Фильтрация по жанрам** — выбранный жанр сохраняется в URL (`?genre=...`).
- 📄 **Страница сериала** — постер, рейтинг, статус, жанры, описание.
- 📋 **Списки пользователя** — «Хочу посмотреть» и «Просмотрено» (хранятся в Supabase).
- 👤 **Аутентификация** — регистрация и вход по email/паролю через Supabase Auth.
- 🛡️ **Защита данных** — RLS-политики в Supabase (каждый видит только свои списки).
- 🖥️ **Адаптивная вёрстка** — тёмная тема, сетка карточек, скелетоны загрузки, обработка ошибок.

---

## 🛠 Технологический стек

| Технология | Назначение |
|---|---|
| **Next.js 16 (App Router)** | Роутинг, серверные компоненты, Route Handlers |
| **React 19** | UI и интерактивность |
| **TypeScript (strict)** | Типобезопасность |
| **Tailwind CSS 4** | Стилизация и адаптив |
| **Supabase** | Аутентификация, PostgreSQL, RLS |
| **TVMaze API** | Внешние данные о сериалах |
| **ESLint + Prettier** | Качество кода |

---

## 📦 Быстрый старт

### 1. Клонирование и установка

```bash
git clone https://github.com/depst0r/cinevault.git
cd cinevault
npm install
