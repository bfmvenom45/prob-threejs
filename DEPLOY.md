# 🚀 Інструкції з деплою

## 📋 Підготовка до публікації

### 1. Перевірка готовності проекту

```bash
# Перевірка збірки
npm run build

# Перевірка лінтера
npm run lint

# Тестування локальної збірки
npm run preview
```

### 2. Оновлення package.json

Переконайтеся що в `package.json` вказана правильна інформація:

```json
{
  "name": "threejs-experimental-playground",
  "description": "Експериментальний майданчик для тестування 3D моделей з Three.js",
  "keywords": ["threejs", "react", "3d", "gltf", "experimental", "playground"],
  "author": "Your Name",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/[your-username]/threejs-experimental-playground.git"
  },
  "homepage": "https://[your-username].github.io/threejs-experimental-playground"
}
```

## 🌐 Деплой на різні платформи

### GitHub Pages

#### Автоматичний деплой через GitHub Actions

1. **Створіть файл** `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v4
      
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

2. **Налаштуйте Vite** для GitHub Pages в `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],
  base: '/threejs-experimental-playground/', // Назва репозіторію
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
```

#### Ручний деплой

```bash
# Збірка проекту
npm run build

# Деплой через gh-pages
npm install -g gh-pages
gh-pages -d dist
```

### Vercel

1. **Зайдіть на** [vercel.com](https://vercel.com)
2. **Підключіть** GitHub репозіторій
3. **Налаштування автоматичні** - Vercel розпізнає Vite проект
4. **Домен**: `https://threejs-experimental-playground.vercel.app`

### Netlify

1. **Зайдіть на** [netlify.com](https://netlify.com)
2. **Deploy from Git** → виберіть репозіторій
3. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Deploy site**

### Railway

```bash
# Встановіть Railway CLI
npm install -g @railway/cli

# Логін
railway login

# Деплой
railway new
railway add
railway deploy
```

## 🔧 Налаштування для продакшн

### Environment Variables

Створіть `.env.production`:

```env
VITE_APP_TITLE=Three.js Experimental Playground
VITE_APP_VERSION=1.0.0
VITE_APP_DESCRIPTION=Експериментальний майданчик для 3D моделей
```

### Performance оптимізації

#### Vite конфігурація для продакшн

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          three: ['three', '@react-three/fiber', '@react-three/drei']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
```

## 📊 Моніторинг після деплою

### Перевірка функціональності

1. **3D рендеринг** - чи працює WebGL
2. **Завантаження моделей** - чи доступні файли в `/models/`
3. **Перемикання мов** - українська/англійська
4. **Респонсивність** - різні розміри екранів
5. **Продуктивність** - FPS та час завантаження

### Аналітика (опціонально)

Додайте Google Analytics в `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔄 CI/CD Pipeline

### GitHub Actions для тестування

```yaml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    - run: npm ci
    - run: npm run lint
    - run: npm run build
    - run: npm run test # якщо є тести
```

## 📱 SEO та соціальні мережі

### Meta теги в index.html

```html
<meta property="og:title" content="Three.js Experimental Playground" />
<meta property="og:description" content="Експериментальний майданчик для тестування 3D моделей" />
<meta property="og:image" content="/preview.png" />
<meta property="og:url" content="https://your-domain.com" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Three.js Experimental Playground" />
<meta name="twitter:description" content="Експериментальний майданчик для тестування 3D моделей" />
<meta name="twitter:image" content="/preview.png" />
```

### Robots.txt

```
User-agent: *
Allow: /

Sitemap: https://your-domain.com/sitemap.xml
```

## ⚡ Troubleshooting

### Поширені проблеми

1. **Шляхи до файлів**
   - Переконайтеся що `base` в vite.config.ts правильний
   - Перевірте шляхи до моделей `/models/`

2. **CORS помилки**
   - Переконайтеся що моделі доступні по HTTPS
   - Перевірте налаштування сервера

3. **Великий розмір bundle**
   - Використовуйте code splitting
   - Оптимізуйте імпорти Three.js

---

**Успішного деплою! 🚀**
