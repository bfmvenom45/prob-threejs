# 📦 Керування великими 3D моделями

## ⚠️ Важливо: Обмеження GitHub

GitHub має обмеження на розмір файлів:
- **Максимальний розмір файлу**: 100 MB
- **Рекомендований розмір**: менше 50 MB
- **Загальний розмір репозіторію**: до 1 GB

## 🗂️ Поточні моделі в проекті

### ✅ Включені в репозіторій (малі файли):
- `duck.glb` - 120KB - Тестова модель качки
- `asds.gltf + asds.bin` - 8.4MB - GLTF модель з окремим буфером
- `test-cube.gltf` - 4KB - Мінімальний тестовий куб
- `my-model.gltf` - 2KB - Простий куб як приклад

### 🚫 Виключені з репозіторію (великі файли):
- `my-model.glb` - 357MB - ❌ Занадто великий для GitHub
- `hacker-room.glb` - 2.4MB - ❌ Видалений для оптимізації

## 💡 Рекомендації для великих моделей

### 1. Git LFS (Large File Storage)
```bash
# Встановіть Git LFS
git lfs install

# Додайте великі файли
git lfs track "*.glb"
git lfs track "public/models/*.glb"

# Коміт LFS налаштувань
git add .gitattributes
git commit -m "Configure Git LFS for large models"
```

### 2. Хмарні сховища
- **AWS S3** - для масштабованого зберігання
- **Google Cloud Storage** - інтеграція з CDN
- **Cloudinary** - спеціалізоване медіа сховище
- **GitHub Releases** - для релізних файлів

### 3. Оптимізація моделей
```bash
# Інструменти для стиснення GLTF
npm install -g gltf-pipeline

# Стиснення моделі
gltf-pipeline -i input.glb -o output.glb --draco.compressionLevel 10
```

### 4. Динамічне завантаження
```typescript
// Завантаження з CDN
const CDN_BASE = 'https://your-cdn.com/models/'
const modelUrl = `${CDN_BASE}large-model.glb`

// Lazy loading
const { scene } = useGLTF(modelUrl, true)
```

## 🔄 Workaround для великих файлів

### Поточне рішення в проекті:
1. **Малі моделі** зберігаються в репозіторії
2. **Великі моделі** виключені через .gitignore
3. **Альтернативні формати** - GLTF замість GLB де можливо
4. **Заглушки** - маленькі тестові моделі замість великих

### Як додати власні великі моделі:
1. Помістіть файли в `public/models/`
2. Додайте шлях в `useModelScanner.ts`
3. **Не комітьте великі файли** - вони автоматично ігноруються

## 📊 Аналіз розмірів файлів

```bash
# Перевірка розміру моделей
du -sh public/models/*

# Загальний розмір проекту
du -sh . --exclude=node_modules
```

## 🚀 Для продакшн деплою

### Рекомендована архітектура:
1. **Статичні ассети** (CSS, JS) - GitHub Pages
2. **Малі моделі** (<10MB) - GitHub репозіторій  
3. **Великі моделі** (>10MB) - CDN або хмарне сховище
4. **Конфігурація** - environment variables для URL

---

*Пам'ятайте: Менші файли = швидше завантаження = краща UX!* ⚡
