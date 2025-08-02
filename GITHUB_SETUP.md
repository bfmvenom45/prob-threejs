# 📋 Інструкції для публікації на GitHub

## 🎯 Кроки для створення репозіторію

### 1. Створіть новий репозіторій на GitHub

1. **Перейдіть на** [github.com](https://github.com)
2. **Натисніть** ➕ "New repository"
3. **Заповніть дані**:
   - Repository name: `prob-threejs`
   - Description: `🎨 Експериментальний майданчик для тестування 3D моделей з Three.js та React`
   - ✅ Public (щоб GitHub Pages працював безкоштовно)
   - ❌ НЕ додавайте README, .gitignore, license (вони вже є в проекті)

### 2. Підключіть локальний репозіторій

Виконайте ці команди в терміналі:

```bash
# Додати remote origin (замініть [your-username] на ваш GitHub username)
git remote add origin https://github.com/[your-username]/prob-threejs.git

# Перевірити remote
git remote -v

# Запушити в GitHub
git push -u origin main
```

### 3. Налаштуйте GitHub Pages

1. **Перейдіть** до Settings репозіторію
2. **Scroll down** до розділу "Pages"
3. **Source**: виберіть "GitHub Actions"
4. **Збережіть налаштування**

GitHub Actions автоматично:
- ✅ Збере проект
- ✅ Задеплоїть на GitHub Pages
- ✅ Проект буде доступний за адресою: `https://[your-username].github.io/prob-threejs/`

## 🔗 Приклад команд для копіювання

Замініть `[your-username]` на ваш GitHub username:

```bash
# Навігація до проекту
cd "/Volumes/Macintosh SSD/JS/prob-threejs"

# Додавання remote
git remote add origin https://github.com/[your-username]/prob-threejs.git

# Пуш на GitHub
git push -u origin main
```

## ✅ Що станеться після пушу

1. **GitHub Actions** автоматично запуститься
2. **Збере проект** (`npm run build`)
3. **Задеплоїть** на GitHub Pages
4. **Через 2-5 хвилин** проект буде доступний онлайн

## 🌐 URL вашого проекту

Після успішного деплою проект буде доступний за адресою:
```
https://[your-username].github.io/prob-threejs/
```

## 🔧 Налаштування для вашого username

Якщо ваш GitHub username не `[your-username]`, оновіть:

1. **В README.md** замініть всі посилання на репозіторій
2. **В package.json** оновіть:
   ```json
   {
     "homepage": "https://[your-username].github.io/prob-threejs",
     "repository": {
       "url": "https://github.com/[your-username]/prob-threejs.git"
     }
   }
   ```

## 📊 Статус деплою

Після пушу перевірте:
- **Actions tab** в GitHub - статус збірки
- **Settings → Pages** - URL готового сайту
- **Commits** - зелена галочка означає успішний деплой

## 🛠️ Якщо щось пішло не так

### Помилки в Actions
1. Перейдіть до **Actions tab**
2. Клікніть на failed run
3. Розгорніть кроки для перегляду логів

### Проблеми з правами
Переконайтеся що в **Settings → Actions → General**:
- ✅ "Allow GitHub Actions to create and approve pull requests"
- ✅ Workflow permissions: "Read and write permissions"

---

**Готово! Ваш 3D playground буде онлайн! 🚀**
